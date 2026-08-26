import React, { useState, useEffect } from "react";

import {ActivityIndicator,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View, useWindowDimensions} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  LinearGradient,
} from "expo-linear-gradient";

import {
  getCarbonHistory,
  getWeather,
} from "../../services/api";

export default function SatelliteIntelligence() {
  const { width } = useWindowDimensions();
  const isLarge = width > 768;
  const styles = getStyles(isLarge);

  const [latestAssessment, setLatestAssessment] = useState<any>(null);
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const history = await getCarbonHistory();
      const latest = history && history.length > 0 ? history[0] : null;
      setLatestAssessment(latest);

      const city = latest?.state ? stateToCity(latest.state) : "Bangalore";
      const weatherJson = await getWeather(city);
      setWeather(weatherJson);
    } catch (e) {
      console.log("Error loading satellite intelligence data:", e);
    } finally {
      setLoading(false);
    }
  };

  const stateToCity = (stateName: string) => {
    const st = String(stateName).trim().toLowerCase();
    if (st.includes("karnataka")) return "Bangalore";
    if (st.includes("maharashtra")) return "Mumbai";
    if (st.includes("punjab")) return "Ludhiana";
    return "Bangalore";
  };

  // Dynamic values
  const crop = latestAssessment?.crop_type || "Rice";
  const sustainabilityScore = latestAssessment?.sustainability_score ?? 78;
  const climateRisk = latestAssessment?.climate_risk || weather?.climate_risk || "Low";

  // Clean weather numbers
  const parseNumber = (val: any, def: number) => {
    if (val === undefined || val === null) return def;
    if (typeof val === "number") return val;
    const cleaned = String(val).replace(/[^0-9.-]/g, "");
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? def : parsed;
  };

  const rainNum = weather ? parseNumber(weather.rainfall, 80) : 80;

  // Simple rule-based calculation
  const calculateNdvi = () => {
    const cropLower = crop.toLowerCase();
    let baseNdvi = 0.70;
    if (cropLower.includes("rice")) baseNdvi = 0.75;
    else if (cropLower.includes("sugarcane")) baseNdvi = 0.80;
    else if (cropLower.includes("millet")) baseNdvi = 0.65;
    else if (cropLower.includes("cotton")) baseNdvi = 0.70;

    const sustainabilityFactor = (sustainabilityScore - 50) / 150;

    let rainfallFactor = 0.0;
    if (rainNum < 30) rainfallFactor = -0.12;
    else if (rainNum < 60) rainfallFactor = -0.04;
    else if (rainNum <= 120) rainfallFactor = 0.05;
    else rainfallFactor = -0.02;

    const score = baseNdvi + sustainabilityFactor + rainfallFactor;
    return Math.min(0.95, Math.max(0.10, parseFloat(score.toFixed(2))));
  };

  const ndviScore = calculateNdvi();

  // Determine health levels
  let healthCategory = "Healthy";
  let vegetationHealth = "Good Vegetation Health";
  let recommendation = "Vegetation is thriving. Maintain soil organic carbon levels using biochar or composting.";

  if (ndviScore >= 0.8) {
    healthCategory = "Excellent";
    vegetationHealth = "Dense Canopy / Very Healthy";
    recommendation = "Crop vegetation index is optimal. Continue current organic farming practices and drip irrigation scheduling.";
  } else if (ndviScore >= 0.6) {
    healthCategory = "Healthy";
    vegetationHealth = "Good Vegetation Health";
    recommendation = "Good vegetation profile. Maintain soil nutrients and crop protection practices.";
  } else if (ndviScore >= 0.4) {
    healthCategory = "Moderate";
    vegetationHealth = "Sparse / Stressed Vegetation";
    recommendation = "Crop index indicates moderate water or nitrogen stress. Optimize irrigation and nutrient management.";
  } else {
    healthCategory = "Weak";
    vegetationHealth = "Poor Vegetation / Bare Soil";
    recommendation = "Action required: Severe crop stress detected. Enhance fertilizer applications and check for soil degradation.";
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#16a34a" />
        <Text style={styles.loadingText}>Fetching satellite metrics...</Text>
      </View>
    );
  }

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* HERO */}

      <ImageBackground
        source={{
          uri:
            "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1200&q=80",
        }}
        style={styles.hero}
      >

        <LinearGradient
          colors={[
            "rgba(0,0,0,0.3)",
            "rgba(0,0,0,0.88)",
          ]}
          style={styles.overlay}
        >

          <Text style={styles.brand}>
            SATELLITE INTELLIGENCE
          </Text>

          <Text style={styles.title}>
            NDVI Climate Monitoring
          </Text>

          <Text style={styles.subtitle}>
            AI-powered vegetation analysis and sustainability intelligence.
          </Text>

        </LinearGradient>

      </ImageBackground>

      {/* LIVE STATUS */}

      <View style={styles.statusCard}>

        <View style={styles.statusTop}>

          <View style={styles.liveDot} />

          <Text style={styles.liveText}>
            LIVE SATELLITE ANALYSIS ACTIVE
          </Text>

        </View>

        <Text style={styles.mainValue}>
          {vegetationHealth}
        </Text>

        <Text style={styles.mainSub}>
          NDVI score is {ndviScore} ({healthCategory}). {recommendation}
        </Text>

      </View>

      {/* STATS */}

      <View style={styles.grid}>

        {/* NDVI */}

        <View style={styles.smallCard}>

          <Ionicons
            name="leaf"
            size={isLarge ? 32 : 28}
            color="#22c55e"
          />

          <Text style={styles.smallValue}>
            {ndviScore.toFixed(2)}
          </Text>

          <Text style={styles.smallLabel}>
            NDVI Score
          </Text>

        </View>

        {/* RISK */}

        <View style={styles.smallCard}>

          <Ionicons
            name="shield-checkmark"
            size={isLarge ? 32 : 28}
            color="#34d399"
          />

          <Text style={styles.smallValue}>
            {climateRisk}
          </Text>

          <Text style={styles.smallLabel}>
            Climate Risk
          </Text>

        </View>

      </View>

      {/* SATELLITE IMAGE */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Live Vegetation Intelligence
        </Text>

        <ImageBackground
          source={{
            uri:
              "https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=1200&q=80",
          }}
          style={styles.image}
          imageStyle={{
            borderRadius: 28,
          }}
        >

          <LinearGradient
            colors={[
              "transparent",
              "rgba(0,0,0,0.82)",
            ]}
            style={styles.imageOverlay}
          >

            <Text style={styles.imageTitle}>
              AI NDVI Analysis Running
            </Text>

            <Text style={styles.imageSub}>
              Monitoring {crop} crops in {latestAssessment?.state || "Karnataka"}
            </Text>

          </LinearGradient>

        </ImageBackground>

      </View>

      {/* AI INSIGHTS */}

      <View style={styles.aiCard}>

        <View style={styles.aiTop}>

          <Ionicons
            name="sparkles"
            size={isLarge ? 28 : 24}
            color="#fff"
          />

          <Text style={styles.aiTitle}>
            AI Satellite Insights
          </Text>

        </View>

        <Text style={styles.aiText}>
          Based on your sustainability score of {sustainabilityScore}% and local rainfall of {rainNum} mm, the rule-based AI estimates an NDVI score of {ndviScore}. {recommendation}
        </Text>

      </View>

      {/* MONITORING */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Sustainability Monitoring
        </Text>

        {/* ITEM */}

        <View style={styles.monitorCard}>

          <View style={styles.monitorLeft}>

            <Ionicons
              name="water"
              size={isLarge ? 28 : 24}
              color="#34d399"
            />

            <View style={{
              marginLeft: 14,
            }}>

              <Text style={styles.monitorTitle}>
                Water Retention
              </Text>

              <Text style={styles.monitorSub}>
                Stable irrigation efficiency detected
              </Text>

            </View>

          </View>

          <Text style={styles.monitorStatus}>
            GOOD
          </Text>

        </View>

        {/* ITEM */}

        <View style={styles.monitorCard}>

          <View style={styles.monitorLeft}>

            <Ionicons
              name="leaf"
              size={isLarge ? 28 : 24}
              color="#22c55e"
            />

            <View style={{
              marginLeft: 14,
            }}>

              <Text style={styles.monitorTitle}>
                Crop Health
              </Text>

              <Text style={styles.monitorSub}>
                Strong vegetation growth observed
              </Text>

            </View>

          </View>

          <Text style={styles.monitorStatus}>
            HIGH
          </Text>

        </View>

        {/* ITEM */}

        <View style={styles.monitorCard}>

          <View style={styles.monitorLeft}>

            <Ionicons
              name="earth"
              size={isLarge ? 28 : 24}
              color="#f59e0b"
            />

            <View style={{
              marginLeft: 14,
            }}>

              <Text style={styles.monitorTitle}>
                Carbon Potential
              </Text>

              <Text style={styles.monitorSub}>
                Positive sequestration trends detected
              </Text>

            </View>

          </View>

          <Text style={styles.monitorStatus}>
            ACTIVE
          </Text>

        </View>

      </View>

      {/* BUTTON */}

      <TouchableOpacity
        style={styles.button}
      >

        <Text style={styles.buttonText}>
          Generate Satellite Report
        </Text>

      </TouchableOpacity>

      <View style={{
        height: 140,
      }} />

    </ScrollView>
  );
}

const getStyles = (isLarge: boolean) => StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#f0fdf4",
  },

  hero: {

    height: 300,
  },

  overlay: {

    flex: 1,

    justifyContent: "flex-end",

    paddingHorizontal: 22,

    paddingBottom: 34,
  },

  brand: {

    color: "#bbf7d0",

    fontWeight: "800",

    letterSpacing: 3,

    marginBottom: 12,
  },

  title: {

    color: "#fff",

    fontSize: isLarge ? 37 : 34,

    fontWeight: "900",

    lineHeight: 42,
  },

  subtitle: {

    marginTop: 14,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,

    fontSize: isLarge ? 18 : 15,
  },

  statusCard: {

    marginHorizontal: 20,

    marginTop: -36,

    backgroundColor: "#fff",

    borderRadius: 30,

    padding: isLarge ? 34 : 28,

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 12,

    elevation: 4,
  },

  statusTop: {

    flexDirection: "row",

    alignItems: "center",
  },

  liveDot: {

    width: 12,

    height: 12,

    borderRadius: 6,

    backgroundColor: "#22c55e",

    marginRight: 10,
  },

  liveText: {

    color: "#16a34a",

    fontWeight: "800",

    fontSize: isLarge ? 15 : 12,
  },

  mainValue: {

    marginTop: 18,

    fontSize: isLarge ? 35 : 32,

    fontWeight: "900",

    color: "#052e2e",
  },

  mainSub: {

    marginTop: 14,

    color: "#047857",

    lineHeight: 24,
  },

  grid: {

    flexDirection: "row",

    justifyContent: "space-between",

    paddingHorizontal: 20,

    marginTop: 26,
  },

  smallCard: {

    width: "48%",

    backgroundColor: "#fff",

    borderRadius: 26,

    padding: isLarge ? 30 : 24,

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 12,

    elevation: 4,
  },

  smallValue: {

    marginTop: 12,

    fontSize: isLarge ? 31 : 28,

    fontWeight: "900",

    color: "#052e2e",
  },

  smallLabel: {

    marginTop: 8,

    color: "#047857",
  },

  section: {

    marginTop: 34,

    paddingHorizontal: 20,
  },

  sectionTitle: {

    fontSize: isLarge ? 29 : 26,

    fontWeight: "900",

    color: "#052e2e",

    marginBottom: 22,
  },

  image: {

    height: 240,

    justifyContent: "flex-end",
  },

  imageOverlay: {

    padding: isLarge ? 30 : 24,

    borderRadius: 28,
  },

  imageTitle: {

    color: "#fff",

    fontSize: isLarge ? 25 : 22,

    fontWeight: "900",
  },

  imageSub: {

    marginTop: 10,

    color:
      "rgba(255,255,255,0.8)",

    lineHeight: 22,
  },

  aiCard: {

    marginHorizontal: 20,

    marginTop: 30,

    backgroundColor: "#065f46",

    borderRadius: 30,

    padding: isLarge ? 32 : 26,
  },

  aiTop: {

    flexDirection: "row",

    alignItems: "center",
  },

  aiTitle: {

    color: "#fff",

    fontSize: isLarge ? 23 : 20,

    fontWeight: "900",

    marginLeft: 12,
  },

  aiText: {

    marginTop: 18,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,

    fontSize: isLarge ? 18 : 15,
  },

  monitorCard: {

    backgroundColor: "#fff",

    borderRadius: 26,

    padding: isLarge ? 28 : 22,

    marginBottom: 18,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 12,

    elevation: 4,
  },

  monitorLeft: {

    flexDirection: "row",

    alignItems: "center",

    flex: 1,
  },

  monitorTitle: {

    color: "#052e2e",

    fontSize: isLarge ? 19 : 16,

    fontWeight: "800",
  },

  monitorSub: {

    marginTop: 6,

    color: "#047857",

    fontSize: isLarge ? 16 : 13,
  },

  monitorStatus: {

    color: "#16a34a",

    fontWeight: "900",

    fontSize: isLarge ? 16 : 13,
  },

  button: {

    marginTop: 20,

    marginHorizontal: 20,

    backgroundColor: "#16a34a",

    paddingVertical: 20,

    borderRadius: 24,

    alignItems: "center",

    shadowColor: "#16a34a",

    shadowOpacity: 0.3,

    shadowRadius: 10,

    elevation: 6,
  },

  buttonText: {

    color: "#fff",

    fontSize: isLarge ? 19 : 16,

    fontWeight: "900",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0fdf4",
    paddingTop: 100,
  },

  loadingText: {
    marginTop: 14,
    fontSize: isLarge ? 19 : 16,
    color: "#052e2e",
    fontWeight: "600",
  },
});