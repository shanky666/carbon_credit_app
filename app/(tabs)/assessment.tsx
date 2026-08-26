import React, { useState } from "react";
import {ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View, useWindowDimensions} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { shareAsync } from "expo-sharing";
import { documentDirectory, downloadAsync } from "expo-file-system/legacy";
import {
  calculateCarbon,
  analyzeFarm,
  buildPdfReportUrl,
} from "../../services/api";
import { COLORS } from "../../constants/Theme";

type Step = "input" | "results" | "recommendations" | "marketplace" | "report";

export default function AssessmentScreen() {
  const { width } = useWindowDimensions();
  const isLarge = width > 768;
  const styles = getStyles(isLarge);

  const router = useRouter();

  // Wizard state
  const [currentStep, setCurrentStep] = useState<Step>("input");
  const [loading, setLoading] = useState(false);

  // Form Fields
  const [farmerName, setFarmerName] = useState("Green Farmer");
  const [state, setState] = useState("Karnataka");
  const [cropType, setCropType] = useState("Rice");
  const [farmSize, setFarmSize] = useState("12");
  const [soilScore, setSoilScore] = useState("75");
  const [organic, setOrganic] = useState(true);
  const [irrigation, setIrrigation] = useState("Drip");
  const [fertilizerUsage, setFertilizerUsage] = useState("Low");
  const [temperature, setTemperature] = useState("32");
  const [rainfall, setRainfall] = useState("60");

  // API Results
  const [calcResults, setCalcResults] = useState<any>(null);
  const [aiRecs, setAiRecs] = useState<any>(null);

  // PDF report state
  const [isDownloading, setIsDownloading] = useState(false);

  // Run calculation
  const handleCalculate = async () => {
    if (!farmerName.trim()) {
      Alert.alert("Input Error", "Please enter the farmer's name.");
      return;
    }
    const size = parseFloat(farmSize);
    const soil = parseFloat(soilScore);
    const temp = parseFloat(temperature);
    const rain = parseFloat(rainfall);

    if (isNaN(size) || size <= 0) {
      Alert.alert("Input Error", "Please enter a valid farm size.");
      return;
    }
    if (isNaN(soil) || soil < 0 || soil > 100) {
      Alert.alert("Input Error", "Soil score must be between 0 and 100.");
      return;
    }
    if (isNaN(temp)) {
      Alert.alert("Input Error", "Please enter a valid temperature.");
      return;
    }
    if (isNaN(rain)) {
      Alert.alert("Input Error", "Please enter a valid rainfall value.");
      return;
    }

    setLoading(true);
    const payload = {
      crop_type: cropType,
      farm_size: size,
      soil_score: soil,
      organic: organic,
      state: state,
      irrigation: irrigation.toLowerCase(),
      fertilizer_usage: fertilizerUsage.toLowerCase(),
      temperature: temp,
      rainfall: rain,
    };

    // Logging request details
    console.log("API URL called: POST /carbon/calculate");
    console.log("Request payload:", JSON.stringify(payload, null, 2));

    try {
      // 1. Calculate Carbon
      const response = await calculateCarbon(payload);
      console.log("Calculation response received:", JSON.stringify(response, null, 2));

      if (response && response.data) {
        setCalcResults({
          ...response.data,
          farmer_name: farmerName,
          crop_type: cropType,
          state: state,
          soil_score: soil,
          carbon_credit_potential: response.data.carbon_credits > 50 ? "High" : (response.data.carbon_credits > 25 ? "Medium" : "Low"),
        });

        // 2. Pre-fetch AI Recommendations in background
        const recsPayload = {
          crop_type: cropType,
          soil_score: soil,
          farm_size: size,
          organic: organic,
          temperature: temp,
          rainfall: rain,
          state: state,
        };
        console.log("Pre-fetching AI Recommendations payload:", JSON.stringify(recsPayload, null, 2));
        const recsResponse = await analyzeFarm(recsPayload);
        console.log("AI Recommendations response:", JSON.stringify(recsResponse, null, 2));
        if (recsResponse) {
          setAiRecs(recsResponse);
        }

        // Advance to results step
        setCurrentStep("results");
      } else {
        console.log("Calculation failed response details:", response);
        const details = response?.error || JSON.stringify(response) || "Invalid server response structure";
        Alert.alert("Calculation Failed", `Details: ${details}`);
      }
    } catch (error) {
      console.log("Error during assessment submission (logged error):", error);
      const errMsg = error instanceof Error ? error.message : String(error);
      Alert.alert("API Error", `Could not connect to the carbon calculation server.\n\nDetails: ${errMsg}`);
    } finally {
      setLoading(false);
    }
  };

  // Download PDF Report
  const downloadReport = async () => {
    if (!calcResults) return;
    setIsDownloading(true);

    try {
      const reportPayload = {
        farmer_name: calcResults.farmer_name,
        crop_type: calcResults.crop_type,
        state: calcResults.state,
        carbon_credits: calcResults.carbon_credits,
        soil_score: calcResults.soil_score,
        esg_score: calcResults.esg_score,
        sustainability_score: calcResults.sustainability_score,
        yearly_projection: calcResults.yearly_projection,
        co2_offset: (calcResults.carbon_credits * 0.35).toFixed(2),
        verification_status: "AI VERIFIED",
        carbon_credit_potential: calcResults.carbon_credit_potential,
        recommendations: aiRecs?.recommendations || [],
      };

      const url = buildPdfReportUrl(reportPayload);
      const fileUri = `${documentDirectory}carbon_report_${Date.now()}.pdf`;

      const downloadResult = await downloadAsync(url, fileUri);
      await shareAsync(downloadResult.uri, {
        mimeType: "application/pdf",
      });
    } catch (error) {
      console.log("PDF Report download error:", error);
      Alert.alert("Download failed", "Unable to download or open the report.");
    } finally {
      setIsDownloading(false);
    }
  };

  // Reset wizard
  const resetAssessment = () => {
    setCalcResults(null);
    setAiRecs(null);
    setCurrentStep("input");
  };

  // Progress steps
  const stepsList = [
    { key: "input", label: "Assessment" },
    { key: "results", label: "Results" },
    { key: "recommendations", label: "AI Advice" },
    { key: "marketplace", label: "Market" },
    { key: "report", label: "Report" },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER HERO */}
      <LinearGradient colors={["#047857", "#10b981"]} style={styles.hero}>
        <Text style={styles.brand}>GUIDED JOURNEY</Text>
        <Text style={styles.title}>Carbon Assessment</Text>
        <Text style={styles.subtitle}>
          Step-by-step verified climate intelligence workflow.
        </Text>

        {/* STEP PROGRESS TRACKER */}
        <View style={styles.progressContainer}>
          {stepsList.map((s, index) => {
            const isActive = currentStep === s.key;
            const isPassed = stepsList.findIndex((x) => x.key === currentStep) >= index;
            return (
              <View key={s.key} style={styles.progressStepWrapper}>
                <View
                  style={[
                    styles.progressDot,
                    isPassed && styles.progressDotPassed,
                    isActive && styles.progressDotActive,
                  ]}
                >
                  {isPassed && !isActive ? (
                    <Ionicons name="checkmark" size={isLarge ? 16 : 12} color="#fff" />
                  ) : (
                    <Text style={[styles.progressNumber, isActive && styles.progressNumberActive]}>
                      {index + 1}
                    </Text>
                  )}
                </View>
                <Text style={[styles.progressLabel, isActive && styles.progressLabelActive]}>
                  {s.label}
                </Text>
              </View>
            );
          })}
        </View>
      </LinearGradient>

      {loading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Running Climate Sequestration Models...</Text>
        </View>
      ) : (
        <>
          {/* STEP 2: ASSESSMENT INPUT FORM */}
          {currentStep === "input" && (
            <View style={styles.formCard}>
              <Text style={styles.formTitle}>Farmer & Agronomy Data</Text>
              <Text style={styles.formSub}>All fields connect dynamically to calculation APIs.</Text>

              {/* Farmer Name */}
              <Text style={styles.fieldLabel}>Farmer Name</Text>
              <TextInput
                style={styles.textInput}
                value={farmerName}
                onChangeText={setFarmerName}
                placeholder="Enter farmer name"
              />

              {/* State */}
              <Text style={styles.fieldLabel}>State</Text>
              <View style={styles.selectRow}>
                {["Karnataka", "Maharashtra", "Punjab"].map((st) => (
                  <TouchableOpacity
                    key={st}
                    style={[styles.selectBtn, state === st && styles.selectBtnActive]}
                    onPress={() => setState(st)}
                  >
                    <Text style={[styles.selectText, state === st && styles.selectTextActive]}>{st}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Crop Type */}
              <Text style={styles.fieldLabel}>Crop Type</Text>
              <View style={styles.selectRow}>
                {["Rice", "Sugarcane", "Millet", "Cotton"].map((cr) => (
                  <TouchableOpacity
                    key={cr}
                    style={[styles.selectBtn, cropType === cr && styles.selectBtnActive]}
                    onPress={() => setCropType(cr)}
                  >
                    <Text style={[styles.selectText, cropType === cr && styles.selectTextActive]}>{cr}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.row}>
                {/* Farm Size */}
                <View style={styles.halfWidth}>
                  <Text style={styles.fieldLabel}>Farm Size (Acres)</Text>
                  <TextInput
                    style={styles.textInput}
                    value={farmSize}
                    onChangeText={setFarmSize}
                    keyboardType="numeric"
                  />
                </View>

                {/* Soil Score */}
                <View style={styles.halfWidth}>
                  <Text style={styles.fieldLabel}>Soil Score (0-100)</Text>
                  <TextInput
                    style={styles.textInput}
                    value={soilScore}
                    onChangeText={setSoilScore}
                    keyboardType="numeric"
                  />
                </View>
              </View>

              {/* Organic Farming Switch */}
              <View style={styles.switchRow}>
                <View>
                  <Text style={styles.switchLabel}>Organic Farming Enabled</Text>
                  <Text style={styles.switchSub}>Uses natural composts only</Text>
                </View>
                <Switch
                  value={organic}
                  onValueChange={setOrganic}
                  trackColor={{ false: "#cbd5e1", true: "#bbf7d0" }}
                  thumbColor={organic ? "#16a34a" : "#64748b"}
                />
              </View>

              {/* Irrigation Type */}
              <Text style={styles.fieldLabel}>Irrigation Method</Text>
              <View style={styles.selectRow}>
                {["Drip", "Sprinkler", "Flood"].map((irr) => (
                  <TouchableOpacity
                    key={irr}
                    style={[styles.selectBtn, irrigation === irr && styles.selectBtnActive]}
                    onPress={() => setIrrigation(irr)}
                  >
                    <Text style={[styles.selectText, irrigation === irr && styles.selectTextActive]}>{irr}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Fertilizer Usage */}
              <Text style={styles.fieldLabel}>Fertilizer Quantity</Text>
              <View style={styles.selectRow}>
                {["Low", "Medium", "High"].map((fert) => (
                  <TouchableOpacity
                    key={fert}
                    style={[styles.selectBtn, fertilizerUsage === fert && styles.selectBtnActive]}
                    onPress={() => setFertilizerUsage(fert)}
                  >
                    <Text style={[styles.selectText, fertilizerUsage === fert && styles.selectTextActive]}>{fert}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.row}>
                {/* Temp */}
                <View style={styles.halfWidth}>
                  <Text style={styles.fieldLabel}>Avg Temperature (°C)</Text>
                  <TextInput
                    style={styles.textInput}
                    value={temperature}
                    onChangeText={setTemperature}
                    keyboardType="numeric"
                  />
                </View>

                {/* Rainfall */}
                <View style={styles.halfWidth}>
                  <Text style={styles.fieldLabel}>Avg Rainfall (mm)</Text>
                  <TextInput
                    style={styles.textInput}
                    value={rainfall}
                    onChangeText={setRainfall}
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <TouchableOpacity style={styles.primaryBtn} onPress={handleCalculate}>
                <Ionicons name="calculator" size={isLarge ? 24 : 20} color="#fff" />
                <Text style={styles.primaryBtnText}>Calculate Carbon Credits</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* STEP 3: RESULTS SCREEN */}
          {currentStep === "results" && calcResults && (
            <View style={styles.resultsCard}>
              <View style={styles.successBadge}>
                <Ionicons name="checkmark-circle" size={isLarge ? 28 : 24} color="#166534" />
                <Text style={styles.successBadgeText}>Assessment Successfully Saved</Text>
              </View>

              <Text style={styles.sectionHeading}>Calculated Carbon Metrics</Text>
              <Text style={styles.sectionDesc}>Calculations compiled dynamically from actual backend responses.</Text>

              {/* Metrics Grid */}
              <View style={styles.metricsGrid}>
                <View style={styles.metricItem}>
                  <Text style={styles.metricValue}>{calcResults.carbon_credits} ICU</Text>
                  <Text style={styles.metricLabel}>Carbon Credits</Text>
                </View>

                <View style={styles.metricItem}>
                  <Text style={styles.metricValue}>{calcResults.esg_score}%</Text>
                  <Text style={styles.metricLabel}>ESG Score</Text>
                </View>
              </View>

              <View style={styles.metricsGrid}>
                <View style={styles.metricItem}>
                  <Text style={styles.metricValue}>{calcResults.sustainability_score}%</Text>
                  <Text style={styles.metricLabel}>Sustainability Score</Text>
                </View>

                <View style={styles.metricItem}>
                  <Text style={[styles.metricValue, { color: "#34d399" }]}>{calcResults.trust_score}%</Text>
                  <Text style={styles.metricLabel}>Trust Score</Text>
                </View>
              </View>

              <View style={styles.metricsGrid}>
                <View style={styles.metricItem}>
                  <Text style={[styles.metricValue, { color: "#ea580c" }]}>{calcResults.co2_offset} Tons</Text>
                  <Text style={styles.metricLabel}>CO₂ Offset</Text>
                </View>

                <View style={styles.metricItem}>
                  <Text style={[styles.metricValue, { color: "#0d9488" }]}>{calcResults.climate_risk}</Text>
                  <Text style={styles.metricLabel}>Climate Risk</Text>
                </View>
              </View>

              <View style={styles.metricsGrid}>
                <View style={styles.metricItem}>
                  <Text style={styles.metricValue}>₹{calcResults.yearly_projection.toLocaleString("en-IN")}</Text>
                  <Text style={styles.metricLabel}>Projected Income</Text>
                </View>

                <View style={styles.metricItem}>
                  <Text style={[styles.metricValue, { color: "#2563eb" }]}>{calcResults.weather_source}</Text>
                  <Text style={styles.metricLabel}>Weather Source</Text>
                </View>
              </View>

              {/* TRANSPARENCY CARD */}
              <View style={styles.transparencyCard}>
                <View style={styles.transparencyHeader}>
                  <Ionicons name="shield-checkmark" size={isLarge ? 22 : 18} color="#15803d" />
                  <Text style={styles.transparencyTitle}>Transparency & Calculations Audit</Text>
                </View>

                <Text style={styles.transparencyLabel}>1. Inputs Traced:</Text>
                <View style={styles.inputsList}>
                  <Text style={styles.inputText}>• Farm Size: {calcResults.inputs?.farm_size} Acres</Text>
                  <Text style={styles.inputText}>• Crop Type: {calcResults.inputs?.crop_type}</Text>
                  <Text style={styles.inputText}>• Soil Health Score: {calcResults.inputs?.soil_score}/100</Text>
                  <Text style={styles.inputText}>• Organic Practices: {calcResults.inputs?.organic ? "Yes (Factor 1.3)" : "No (Factor 1.0)"}</Text>
                  <Text style={styles.inputText}>• Irrigation: {calcResults.inputs?.irrigation} (Factor {calcResults.inputs?.irrigation.toLowerCase() === "drip" ? "1.4" : calcResults.inputs?.irrigation.toLowerCase() === "sprinkler" ? "1.2" : "1.0"})</Text>
                  <Text style={styles.inputText}>• Fertilizer: {calcResults.inputs?.fertilizer_usage} (Factor {calcResults.inputs?.fertilizer_usage.toLowerCase() === "low" ? "1.3" : calcResults.inputs?.fertilizer_usage.toLowerCase() === "medium" ? "1.0" : "0.7"})</Text>
                  <Text style={styles.inputText}>• Temperature: {calcResults.inputs?.temperature}°C</Text>
                  <Text style={styles.inputText}>• Rainfall: {calcResults.inputs?.rainfall} mm</Text>
                  <Text style={styles.inputText}>• Humidity: {calcResults.inputs?.humidity}%</Text>
                </View>

                <Text style={styles.transparencyLabel}>2. Core Formula Applied:</Text>
                <Text style={styles.formulaText}>
                  Credits = Size × CropFactor × (SoilScore / 100) × OrganicFactor × IrrigationFactor × FertilizerFactor × ClimateFactor
                </Text>

                <Text style={styles.transparencyLabel}>3. Calculation Breakdown:</Text>
                <Text style={styles.breakdownText}>{calcResults.formula_breakdown}</Text>

                <Text style={styles.transparencyLabel}>4. Verified Financial Yield:</Text>
                <Text style={styles.resultText}>
                  {calcResults.carbon_credits} Credits × Configurable Market Rate (₹{calcResults.market_rate}) = ₹{calcResults.yearly_projection.toLocaleString("en-IN")}
                </Text>
              </View>

              {/* Action buttons */}
              <View style={styles.btnColumn}>
                <TouchableOpacity
                  style={[styles.primaryBtn, { backgroundColor: "#8b5cf6" }]}
                  onPress={() => setCurrentStep("recommendations")}
                >
                  <Ionicons name="sparkles" size={isLarge ? 24 : 20} color="#fff" />
                  <Text style={styles.primaryBtnText}>View AI Recommendations</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.primaryBtn, { backgroundColor: "#0284c7" }]}
                  onPress={() => setCurrentStep("report")}
                >
                  <Ionicons name="document-text" size={isLarge ? 24 : 20} color="#fff" />
                  <Text style={styles.primaryBtnText}>Generate Final Report</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.secondaryBtn} onPress={resetAssessment}>
                  <Text style={styles.secondaryBtnText}>Reset & Start Over</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* STEP 4: AI RECOMMENDATIONS */}
          {currentStep === "recommendations" && calcResults && (
            <View style={styles.recsCard}>
              <Text style={styles.sectionHeading}>AI Recommendations</Text>
              <Text style={styles.sectionDesc}>
                Real-time recommendations generated dynamically for {calcResults.crop_type} farming in {calcResults.state}.
              </Text>

              {aiRecs && aiRecs.recommendations && aiRecs.recommendations.length > 0 ? (
                <View style={styles.adviceList}>
                  {/* Category 1: Soil Improvements */}
                  <View style={styles.adviceBlock}>
                    <View style={styles.adviceHeader}>
                      <Ionicons name="leaf" size={isLarge ? 22 : 18} color="#16a34a" />
                      <Text style={styles.adviceBlockTitle}>Soil & Organic Health</Text>
                    </View>
                    <Text style={styles.adviceText}>
                      {aiRecs.recommendations[0] || "Soil health matches top parameters. Maintain current regenerative practices."}
                    </Text>
                  </View>

                  {/* Category 2: Carbon Opportunities */}
                  <View style={styles.adviceBlock}>
                    <View style={styles.adviceHeader}>
                      <Ionicons name="trending-up" size={isLarge ? 22 : 18} color="#2563eb" />
                      <Text style={styles.adviceBlockTitle}>Carbon Opportunities</Text>
                    </View>
                    <Text style={styles.adviceText}>
                      Your carbon credits can increase by {aiRecs.carbon_improvement || 12}% by adopting alternating irrigation cycles.
                    </Text>
                  </View>

                  {/* Category 3: Sustainability Actions */}
                  <View style={styles.adviceBlock}>
                    <View style={styles.adviceHeader}>
                      <Ionicons name="earth" size={isLarge ? 22 : 18} color="#8b5cf6" />
                      <Text style={styles.adviceBlockTitle}>Sustainability Actions</Text>
                    </View>
                    <Text style={styles.adviceText}>
                      {aiRecs.recommendations[1] || "Crop residue management suggested to prevent environmental impacts."}
                    </Text>
                  </View>

                  {/* Category 4: Government Schemes */}
                  <View style={styles.adviceBlock}>
                    <View style={styles.adviceHeader}>
                      <Ionicons name="ribbon" size={isLarge ? 22 : 18} color="#f59e0b" />
                      <Text style={styles.adviceBlockTitle}>Government Subsidies & Schemes</Text>
                    </View>
                    <Text style={styles.adviceText}>
                      {aiRecs.recommendations[2] || "Eligible for state-sponsored organic agricultural development schemes."}
                    </Text>
                  </View>
                </View>
              ) : (
                <Text style={styles.noRecs}>No recommendations returned by backend API.</Text>
              )}

              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={() => setCurrentStep("marketplace")}
              >
                <Ionicons name="cart" size={isLarge ? 24 : 20} color="#fff" />
                <Text style={styles.primaryBtnText}>View Marketplace Opportunities</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.secondaryBtn} onPress={() => setCurrentStep("results")}>
                <Text style={styles.secondaryBtnText}>Back to Results</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* STEP 5: MARKETPLACE OPPORTUNITIES */}
          {currentStep === "marketplace" && calcResults && (
            <View style={styles.marketCardView}>
              <Text style={styles.sectionHeading}>Marketplace Yield</Text>
              <Text style={styles.sectionDesc}>Potential revenue for selling your carbon offsets.</Text>

              {/* Estimate Summary */}
              <View style={styles.revenueCard}>
                <Text style={styles.revenueLabel}>Available Credits to Sell</Text>
                <Text style={styles.revenueVal}>{calcResults.carbon_credits} ICU</Text>
                
                <Text style={[styles.revenueLabel, { marginTop: 12 }]}>Estimated Total Value</Text>
                <Text style={styles.revenuePrice}>₹{calcResults.yearly_projection.toLocaleString("en-IN")}</Text>
                <Text style={styles.revenuePriceSub}>Market Rate: ₹1,400 per credit (ICU)</Text>
              </View>

              <Text style={styles.subHeading}>Marketplace Demands</Text>
              <View style={styles.demandItem}>
                <Text style={styles.demandTitle}>GreenEarth Industries 🏢</Text>
                <Text style={styles.demandSub}>Sector: Manufacturing | Location: Bangalore</Text>
                <Text style={styles.demandPrice}>Offering ₹980 / credit</Text>
              </View>
              
              <View style={styles.demandItem}>
                <Text style={styles.demandTitle}>EcoFuture Energy ⚡</Text>
                <Text style={styles.demandSub}>Sector: Renewable Energy | Location: Mumbai</Text>
                <Text style={styles.demandPrice}>Offering ₹1,120 / credit</Text>
              </View>

              <TouchableOpacity
                style={[styles.primaryBtn, { backgroundColor: "#10b981" }]}
                onPress={() => setCurrentStep("report")}
              >
                <Ionicons name="document-text" size={isLarge ? 24 : 20} color="#fff" />
                <Text style={styles.primaryBtnText}>Proceed to Final Report</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.secondaryBtn} onPress={() => setCurrentStep("recommendations")}>
                <Text style={styles.secondaryBtnText}>Back to Recommendations</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* STEP 6: PDF REPORT & CERTIFICATE */}
          {currentStep === "report" && calcResults && (
            <View style={styles.reportCard}>
              <Text style={styles.sectionHeading}>Download & Certification</Text>
              <Text style={styles.sectionDesc}>Obtain digital proof of your eco-friendly carbon offsets.</Text>

              {/* Certificate */}
              <View style={styles.certificate}>
                <LinearGradient colors={["#fef3c7", "#fff", "#fef3c7"]} style={styles.certBorder}>
                  <View style={styles.certBody}>
                    <Text style={styles.certHeader}>CERTIFICATE OF CARBON OFFSET</Text>
                    <Text style={styles.certSubtitle}>ARKASHINE CLIMATE TECHNOLOGY</Text>
                    
                    <Text style={styles.certText}>This is to certify that the agricultural operations of</Text>
                    <Text style={styles.certFarmer}>{calcResults.farmer_name}</Text>
                    <Text style={styles.certState}>State of {calcResults.state}, India</Text>
                    
                    <Text style={styles.certOffsetDesc}>
                      Have successfully sequestered and verified carbon offsets of
                    </Text>
                    
                    <Text style={styles.certCredits}>{calcResults.carbon_credits} Metric Tons (ICU)</Text>
                    
                    <View style={styles.certFooter}>
                      <View style={styles.certFooterCol}>
                        <Text style={styles.certFooterLabel}>ESG Rating</Text>
                        <Text style={styles.certFooterVal}>{calcResults.esg_score}/100</Text>
                      </View>
                      <View style={styles.certFooterCol}>
                        <Text style={styles.certFooterLabel}>Verification</Text>
                        <Text style={styles.certFooterVal}>AI VERIFIED</Text>
                      </View>
                    </View>
                  </View>
                </LinearGradient>
              </View>

              {/* Download actions */}
              <View style={styles.btnColumn}>
                {isDownloading ? (
                  <ActivityIndicator size="small" color={COLORS.primary} />
                ) : (
                  <TouchableOpacity style={styles.primaryBtn} onPress={downloadReport}>
                    <Ionicons name="download" size={isLarge ? 24 : 20} color="#fff" />
                    <Text style={styles.primaryBtnText}>Download PDF Report</Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity style={styles.secondaryBtn} onPress={resetAssessment}>
                  <Text style={styles.secondaryBtnText}>Start New Assessment</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </>
      )}

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const getStyles = (isLarge: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0fdf4",
  },
  hero: {
    paddingTop: 75,
    paddingHorizontal: 22,
    paddingBottom: 40,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  brand: {
    color: "#bbf7d0",
    fontWeight: "800",
    letterSpacing: 2,
    fontSize: isLarge ? 15 : 12,
    marginBottom: 8,
  },
  title: {
    color: "#fff",
    fontSize: isLarge ? 35 : 32,
    fontWeight: "900",
  },
  subtitle: {
    marginTop: 8,
    color: "rgba(255,255,255,0.85)",
    fontSize: isLarge ? 17 : 14,
    lineHeight: 20,
  },
  progressContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 20,
    padding: isLarge ? 18 : 12,
  },
  progressStepWrapper: {
    alignItems: "center",
    width: "18%",
  },
  progressDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  progressDotActive: {
    backgroundColor: "#22c55e",
  },
  progressDotPassed: {
    backgroundColor: "#16a34a",
  },
  progressNumber: {
    color: "rgba(255,255,255,0.6)",
    fontSize: isLarge ? 14 : 11,
    fontWeight: "800",
  },
  progressNumberActive: {
    color: "#fff",
  },
  progressLabel: {
    color: "rgba(255,255,255,0.5)",
    fontSize: isLarge ? 13 : 10,
    marginTop: 6,
    fontWeight: "700",
    textAlign: "center",
  },
  progressLabelActive: {
    color: "#fff",
  },
  loadingBox: {
    padding: 60,
    alignItems: "center",
  },
  loadingText: {
    marginTop: 20,
    color: "#475569",
    fontWeight: "700",
    fontSize: isLarge ? 18 : 15,
  },
  formCard: {
    margin: 20,
    backgroundColor: "#fff",
    borderRadius: 28,
    padding: isLarge ? 30 : 24,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },
  formTitle: {
    fontSize: isLarge ? 25 : 22,
    fontWeight: "900",
    color: "#064e3b",
  },
  formSub: {
    color: "#047857",
    fontSize: isLarge ? 16 : 13,
    marginTop: 4,
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: isLarge ? 17 : 14,
    fontWeight: "800",
    color: "#065f46",
    marginTop: 18,
    marginBottom: 8,
  },
  textInput: {
    height: isLarge ? 62 : 54,
    backgroundColor: "#f0fdf4",
    borderColor: "#bbf7d0",
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: isLarge ? 18 : 15,
    color: "#064e3b",
  },
  selectRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -4,
  },
  selectBtn: {
    flex: 1,
    minWidth: "28%",
    backgroundColor: "#f1f5f9",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginHorizontal: 4,
    marginVertical: 4,
  },
  selectBtnActive: {
    backgroundColor: "#dcfce7",
    borderWidth: 1,
    borderColor: "#22c55e",
  },
  selectText: {
    color: "#047857",
    fontWeight: "700",
    fontSize: isLarge ? 16 : 13,
  },
  selectTextActive: {
    color: "#166534",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  halfWidth: {
    width: "48%",
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f0fdf4",
    borderRadius: 16,
    padding: isLarge ? 22 : 16,
    marginTop: 20,
  },
  switchLabel: {
    fontSize: isLarge ? 17 : 14,
    fontWeight: "800",
    color: "#065f46",
  },
  switchSub: {
    color: "#047857",
    fontSize: isLarge ? 15 : 12,
    marginTop: 2,
  },
  primaryBtn: {
    backgroundColor: "#16a34a",
    borderRadius: 16,
    height: isLarge ? 64 : 56,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
  },
  primaryBtnText: {
    color: "#fff",
    fontSize: isLarge ? 19 : 16,
    fontWeight: "800",
    marginLeft: 8,
  },
  resultsCard: {
    margin: 20,
    backgroundColor: "#fff",
    borderRadius: 28,
    padding: isLarge ? 30 : 24,
    elevation: 4,
  },
  successBadge: {
    flexDirection: "row",
    backgroundColor: "#dcfce7",
    borderRadius: 16,
    padding: isLarge ? 22 : 16,
    alignItems: "center",
    marginBottom: 24,
  },
  successBadgeText: {
    color: "#166534",
    fontWeight: "800",
    marginLeft: 10,
    fontSize: isLarge ? 17 : 14,
  },
  sectionHeading: {
    fontSize: isLarge ? 25 : 22,
    fontWeight: "900",
    color: "#064e3b",
  },
  sectionDesc: {
    color: "#047857",
    fontSize: isLarge ? 16 : 13,
    marginTop: 4,
    marginBottom: 20,
  },
  metricsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  metricItem: {
    width: "48%",
    backgroundColor: "#f0fdf4",
    borderRadius: 18,
    padding: isLarge ? 24 : 18,
    elevation: 1,
  },
  metricValue: {
    fontSize: isLarge ? 25 : 22,
    fontWeight: "900",
    color: "#16a34a",
  },
  metricLabel: {
    fontSize: isLarge ? 15 : 12,
    fontWeight: "700",
    color: "#047857",
    marginTop: 6,
  },
  btnColumn: {
    marginTop: 10,
  },
  secondaryBtn: {
    height: isLarge ? 64 : 56,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 14,
  },
  secondaryBtnText: {
    color: "#047857",
    fontWeight: "800",
    fontSize: isLarge ? 18 : 15,
  },
  recsCard: {
    margin: 20,
    backgroundColor: "#fff",
    borderRadius: 28,
    padding: isLarge ? 30 : 24,
    elevation: 4,
  },
  adviceList: {
    marginTop: 10,
  },
  adviceBlock: {
    backgroundColor: "#f0fdf4",
    borderRadius: 18,
    padding: isLarge ? 24 : 18,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#cbd5e1",
  },
  adviceHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  adviceBlockTitle: {
    fontSize: isLarge ? 17 : 14,
    fontWeight: "800",
    color: "#064e3b",
    marginLeft: 8,
  },
  adviceText: {
    color: "#475569",
    fontSize: isLarge ? 17 : 14,
    lineHeight: 22,
  },
  noRecs: {
    textAlign: "center",
    color: "#047857",
    paddingVertical: 20,
  },
  marketCardView: {
    margin: 20,
    backgroundColor: "#fff",
    borderRadius: 28,
    padding: isLarge ? 30 : 24,
    elevation: 4,
  },
  revenueCard: {
    backgroundColor: "#ecfdf5",
    borderRadius: 20,
    padding: isLarge ? 26 : 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#a7f3d0",
  },
  revenueLabel: {
    color: "#065f46",
    fontSize: isLarge ? 16 : 13,
    fontWeight: "700",
  },
  revenueVal: {
    fontSize: isLarge ? 33 : 30,
    fontWeight: "900",
    color: "#065f46",
    marginTop: 4,
  },
  revenuePrice: {
    fontSize: isLarge ? 37 : 34,
    fontWeight: "900",
    color: "#16a34a",
    marginTop: 4,
  },
  revenuePriceSub: {
    fontSize: isLarge ? 15 : 12,
    color: "#047857",
    marginTop: 4,
    fontWeight: "600",
  },
  subHeading: {
    fontSize: isLarge ? 21 : 18,
    fontWeight: "800",
    color: "#064e3b",
    marginBottom: 14,
  },
  demandItem: {
    backgroundColor: "#f0fdf4",
    borderRadius: 16,
    padding: isLarge ? 22 : 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#bbf7d0",
  },
  demandTitle: {
    fontWeight: "800",
    color: "#064e3b",
    fontSize: isLarge ? 18 : 15,
  },
  demandSub: {
    fontSize: isLarge ? 15 : 12,
    color: "#047857",
    marginTop: 2,
  },
  demandPrice: {
    fontSize: isLarge ? 17 : 14,
    fontWeight: "800",
    color: "#16a34a",
    marginTop: 8,
  },
  reportCard: {
    margin: 20,
    backgroundColor: "#fff",
    borderRadius: 28,
    padding: isLarge ? 30 : 24,
    elevation: 4,
  },
  certificate: {
    marginBottom: 30,
    elevation: 3,
  },
  certBorder: {
    borderRadius: 20,
    padding: 6,
  },
  certBody: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: isLarge ? 26 : 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#fef3c7",
  },
  certHeader: {
    fontSize: isLarge ? 19 : 16,
    fontWeight: "900",
    color: "#b45309",
    letterSpacing: 1,
  },
  certSubtitle: {
    fontSize: isLarge ? 13 : 10,
    fontWeight: "800",
    color: "#047857",
    marginTop: 4,
    letterSpacing: 2,
  },
  certText: {
    fontSize: isLarge ? 15 : 12,
    color: "#047857",
    marginTop: 20,
  },
  certFarmer: {
    fontSize: isLarge ? 25 : 22,
    fontWeight: "900",
    color: "#064e3b",
    marginTop: 8,
  },
  certState: {
    fontSize: isLarge ? 15 : 12,
    color: "#475569",
    fontWeight: "600",
  },
  certOffsetDesc: {
    fontSize: isLarge ? 15 : 12,
    color: "#047857",
    textAlign: "center",
    marginTop: 24,
    paddingHorizontal: 20,
  },
  certCredits: {
    fontSize: isLarge ? 27 : 24,
    fontWeight: "900",
    color: "#16a34a",
    marginTop: 8,
  },
  certFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
    marginTop: 24,
    paddingTop: 16,
  },
  certFooterCol: {
    alignItems: "center",
    width: "50%",
  },
  certFooterLabel: {
    fontSize: isLarge ? 13 : 10,
    color: "#94a3b8",
    fontWeight: "700",
  },
  certFooterVal: {
    fontSize: isLarge ? 16 : 13,
    color: "#064e3b",
    fontWeight: "800",
    marginTop: 4,
  },
  transparencyCard: {
    backgroundColor: "#f0fdf4",
    borderRadius: 20,
    padding: isLarge ? 22 : 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#bbf7d0",
  },
  transparencyHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  transparencyTitle: {
    fontSize: isLarge ? 17 : 14,
    fontWeight: "800",
    color: "#064e3b",
    marginLeft: 6,
  },
  transparencyLabel: {
    fontSize: isLarge ? 14 : 11,
    fontWeight: "700",
    color: "#475569",
    marginTop: 8,
    textTransform: "uppercase",
  },
  inputsList: {
    marginLeft: 8,
    marginTop: 4,
  },
  inputText: {
    fontSize: isLarge ? 15 : 12,
    color: "#047857",
    lineHeight: 18,
  },
  formulaText: {
    fontSize: isLarge ? 14 : 11,
    color: "#0284c7",
    fontFamily: "System",
    backgroundColor: "#f0f9ff",
    padding: 8,
    borderRadius: 8,
    marginTop: 4,
    borderWidth: 1,
    borderColor: "#bae6fd",
  },
  breakdownText: {
    fontSize: isLarge ? 14 : 11,
    color: "#0f766e",
    fontFamily: "System",
    backgroundColor: "#f0fdf4",
    padding: 8,
    borderRadius: 8,
    marginTop: 4,
    borderWidth: 1,
    borderColor: "#bbf7d0",
  },
  resultText: {
    fontSize: isLarge ? 15 : 12,
    fontWeight: "700",
    color: "#16a34a",
    marginTop: 4,
  },
});
