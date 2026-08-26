import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { LineChart } from "react-native-chart-kit";
import {
  getCarbonHistory,
  getAnalyticsSummary,
  getWeather,
} from "../../services/api";
import { COLORS } from "../../constants/Theme";

export default function Dashboard() {
  const { width } = useWindowDimensions();
  const isLarge = width > 768;
  const styles = getStyles(isLarge);
  const router = useRouter();

  const [summary, setSummary] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [weatherData, setWeatherData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  // User profile definition (Green Farmer is the authenticated user)
  const LOGGED_IN_USER = {
    name: "Green Farmer",
    email: "farmer@climatehub.org",
    state: "Karnataka",
    crop_type: "Rice",
    farm_size: 12
  };

  const loadData = async () => {
    setIsLoading(true);
    try {
      const historyData = await getCarbonHistory().catch(() => []);
      if (historyData && Array.isArray(historyData)) {
        setHistory(historyData);
      }

      // Filter reports by logged-in user's state & crop type
      const userHistoryData = historyData.filter((item: any) => 
        item &&
        item.crop_type &&
        item.state &&
        item.crop_type.toLowerCase() === LOGGED_IN_USER.crop_type.toLowerCase() &&
        item.state.toLowerCase() === LOGGED_IN_USER.state.toLowerCase()
      );

      const latest = userHistoryData && userHistoryData.length > 0 ? userHistoryData[0] : null;
      const city = latest && latest.state ? stateToCity(latest.state) : "Hubli";
      const weatherJson = await getWeather(city).catch(() => null);
      const summaryData = await getAnalyticsSummary().catch(() => null);

      if (summaryData) setSummary(summaryData);
      if (weatherJson) setWeatherData(weatherJson);
    } catch (error) {
      console.log("Error loading dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const stateToCity = (stateName: string) => {
    const st = String(stateName).trim().toLowerCase();
    if (st.includes("karnataka")) return "Hubli";
    if (st.includes("maharashtra")) return "Mumbai";
    if (st.includes("punjab")) return "Ludhiana";
    return "Hubli";
  };

  const userHistory = history.filter((item: any) => 
    item &&
    item.crop_type &&
    item.state &&
    item.crop_type.toLowerCase() === LOGGED_IN_USER.crop_type.toLowerCase() &&
    item.state.toLowerCase() === LOGGED_IN_USER.state.toLowerCase()
  );

  const hasAssessments = userHistory.length > 0;
  const latestAssessment = hasAssessments ? userHistory[0] : null;

  // Chart Setup - use userHistory
  const chartRecords = userHistory
    .filter((item) => item && typeof item === "object")
    .slice()
    .reverse();

  const chartLabels = chartRecords.map((_, index) => `A${index + 1}`);
  const chartWidth = Math.max(width - 40, 320);

  const chartData = {
    labels: chartLabels.length > 0 ? chartLabels.slice(-6) : ["A1", "A2", "A3", "A4", "A5", "A6"],
    datasets: [
      {
        data: chartRecords.length > 0
          ? chartRecords.slice(-6).map((item) => Number(item.carbon_credits) || 0)
          : [72, 85, 96, 120, 142, 168],
      },
    ],
  };

  const chartConfig = {
    backgroundGradientFrom: "#ffffff",
    backgroundGradientTo: "#ffffff",
    decimalPlaces: 1,
    color: (opacity = 1) => `rgba(22, 163, 74, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(71, 85, 105, ${opacity})`,
    style: {
      borderRadius: 24,
    },
    propsForDots: {
      r: "5",
      strokeWidth: "2",
      stroke: "#16a34a",
    },
  };

  const formatCurrency = (num: number) => {
    return "₹" + num.toLocaleString("en-IN");
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading climate intelligence...</Text>
      </View>
    );
  }

  // KPIs derived dynamically from userHistory to prevent global data mixing
  // Use screenshot placeholders if no data exists
  const carbonCredits = hasAssessments
    ? userHistory.reduce((sum, item) => sum + (Number(item.carbon_credits) || 0), 0)
    : 168;

  const sustainabilityScore = hasAssessments
    ? userHistory.reduce((sum, item) => sum + (Number(item.sustainability_score) || 0), 0) / userHistory.length
    : 87;

  const estimatedIncome = hasAssessments
    ? userHistory.reduce((sum, item) => sum + (Number(item.yearly_projection) || 0), 0)
    : 235200;

  const esgScore = hasAssessments
    ? userHistory.reduce((sum, item) => sum + (Number(item.esg_score) || 0), 0) / userHistory.length
    : 90;

  const treesEquiv = Math.round(carbonCredits * 15);
  const co2OffsetVal = Math.round(carbonCredits * 1.8);
  const energySavedVal = Math.round(carbonCredits * 240);
  const waterSavedVal = Math.round(carbonCredits * 180);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* HEADER HERO */}
      <LinearGradient colors={["#047857", "#10b981"]} style={styles.hero}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.welcomeText}>Good Morning,</Text>
            <Text style={styles.title}>Green Farmer 👋</Text>
            <Text style={styles.brand}>CLIMATE HUB</Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.bellBtn}>
              <Ionicons name="notifications" size={isLarge ? 28 : 24} color="#fff" />
              <View style={styles.bellBadge} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.profileBtn} onPress={() => router.push("/profile")}>
              <View style={styles.avatarContainer}>
                <Text style={styles.avatarText}>GF</Text>
                <View style={styles.checkBadge}>
                  <Ionicons name="checkmark" size={10} color="#fff" />
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Location & Weather Badge in Row */}
        <View style={styles.badgesRow}>
          <View style={styles.weatherBadge}>
            <Text style={styles.weatherBadgeText}>📍 Hubli</Text>
          </View>
          <View style={styles.weatherBadge}>
            <Text style={styles.weatherBadgeText}>
              ☁️ {weatherData ? weatherData.weather : "Clouds"} • {weatherData ? weatherData.temperature : "25"}°C • 💧 {weatherData ? weatherData.humidity : "72"}%
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* DEMO MODE SWITCH BANNER */}
      <View style={styles.demoBanner}>
        <View style={styles.demoLeft}>
          <Ionicons name="desktop-outline" size={20} color="#16a34a" />
          <Text style={styles.demoText}>Enable Demo Mode (Viva Presentation)</Text>
        </View>
        <TouchableOpacity style={styles.demoBadge} onPress={() => setDemoMode(!demoMode)}>
          <Text style={styles.demoBadgeText}>{demoMode ? "ON" : "OFF"}</Text>
        </TouchableOpacity>
      </View>

      {/* CLIMATE ALERTS */}
      <View style={styles.alertsCard}>
        <View style={styles.sectionHeader}>
          <Ionicons name="eye-outline" size={20} color="#1e293b" />
          <Text style={styles.sectionTitle}>Climate Alerts</Text>
        </View>

        <View style={[styles.alertItem, { borderLeftColor: "#ef4444" }]}>
          <Ionicons name="warning-outline" size={18} color="#ef4444" />
          <Text style={styles.alertText}>Heavy rainfall predicted tomorrow in Punjab region (+40mm)</Text>
        </View>
        <View style={[styles.alertItem, { borderLeftColor: "#f97316" }]}>
          <Ionicons name="thermometer-outline" size={18} color="#f97316" />
          <Text style={styles.alertText}>High heat stress forecast between 12 PM - 3 PM</Text>
        </View>
        <View style={[styles.alertItem, { borderLeftColor: "#3b82f6" }]}>
          <Ionicons name="water-outline" size={18} color="#3b82f6" />
          <Text style={styles.alertText}>Low soil moisture detected in Sector B</Text>
        </View>
        <View style={[styles.alertItem, { borderLeftColor: "#ef4444" }]}>
          <Ionicons name="alert-circle-outline" size={18} color="#ef4444" />
          <Text style={styles.alertText}>Methane emissions increasing in agricultural zone 3</Text>
        </View>
        <View style={[styles.alertItem, { borderLeftColor: "#22c55e" }]}>
          <Ionicons name="trending-up-outline" size={18} color="#22c55e" />
          <Text style={styles.alertText}>Carbon market price increased by ▲ +4% to ₹1385</Text>
        </View>
        <View style={[styles.alertItem, { borderLeftColor: "#3b82f6" }]}>
          <Ionicons name="sync-outline" size={18} color="#3b82f6" />
          <Text style={styles.alertText}>Satellite NDVI mapping updated (last synced: just now)</Text>
        </View>
      </View>

      {/* START CARBON ASSESSMENT GREEN BANNER */}
      <TouchableOpacity
        style={styles.greenBanner}
        onPress={() => router.push("/(tabs)/assessment")}
      >
        <View style={styles.greenBannerLeft}>
          <View style={styles.calculatorIconBox}>
            <Ionicons name="calculator" size={24} color="#16a34a" />
          </View>
          <View style={styles.greenBannerTextCol}>
            <Text style={styles.greenBannerTitle}>Start Carbon Assessment</Text>
            <Text style={styles.greenBannerSub}>Measure • Reduce • Earn Credits</Text>
          </View>
        </View>
        <View style={styles.arrowCircle}>
          <Ionicons name="arrow-forward" size={20} color="#16a34a" />
        </View>
      </TouchableOpacity>

      {/* YOUR CLIMATE IMPACT */}
      <View style={styles.impactCard}>
        <View style={styles.impactTitleRow}>
          <Text style={styles.impactTitle}>Your Climate Impact 🌏</Text>
        </View>
        <Text style={styles.impactSub}>Real-time global sustainability contribution</Text>

        <View style={styles.impactGrid}>
          <View style={styles.impactCol}>
            <Ionicons name="leaf-outline" size={24} color="#16a34a" />
            <Text style={styles.impactVal}>{treesEquiv}</Text>
            <Text style={styles.impactLbl}>Trees Equiv.</Text>
          </View>
          <View style={styles.impactCol}>
            <Ionicons name="cloud-outline" size={24} color="#0284c7" />
            <Text style={styles.impactVal}>{co2OffsetVal}t</Text>
            <Text style={styles.impactLbl}>CO₂ Offset</Text>
          </View>
          <View style={styles.impactCol}>
            <Ionicons name="thunderstorm-outline" size={24} color="#eab308" />
            <Text style={styles.impactVal}>{energySavedVal}</Text>
            <Text style={styles.impactLbl}>Energy Saved</Text>
          </View>
          <View style={styles.impactCol}>
            <Ionicons name="water-outline" size={24} color="#3b82f6" />
            <Text style={styles.impactVal}>{waterSavedVal}L</Text>
            <Text style={styles.impactLbl}>Water Saved</Text>
          </View>
        </View>
      </View>

      {/* ARKASHINE REGISTRY STATUS */}
      <View style={styles.registryCard}>
        <Text style={styles.registryTitle}>Arkashine Registry Status</Text>
        <Text style={styles.registrySub}>Real-time system parameters and climate intelligence</Text>

        <View style={styles.registryRow}>
          {/* Today's Climate */}
          <View style={styles.registryBox}>
            <Text style={styles.registryBoxTitle}>☁️ Today's Climate</Text>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>Temperature</Text><Text style={styles.registryGridVal}>{weatherData ? weatherData.temperature : "26"}°C</Text></View>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>Humidity</Text><Text style={styles.registryGridVal}>{weatherData ? weatherData.humidity : "84"}%</Text></View>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>Rainfall</Text><Text style={styles.registryGridVal}>0.4 mm</Text></View>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>Wind</Text><Text style={styles.registryGridVal}>3.77 m/s</Text></View>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>AQI</Text><Text style={[styles.registryGridVal, { color: "#16a34a" }]}>Good (42)</Text></View>
          </View>

          {/* Carbon Status */}
          <View style={styles.registryBox}>
            <Text style={styles.registryBoxTitle}>❇️ Carbon Status</Text>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>CO₂ Produced</Text><Text style={styles.registryGridVal}>1.2 Tons</Text></View>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>CO₂ Saved</Text><Text style={styles.registryGridVal}>{co2OffsetVal} Tons</Text></View>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>Neutral Progress</Text><Text style={[styles.registryGridVal, { color: "#16a34a" }]}>87%</Text></View>
          </View>
        </View>

        <View style={styles.registryRow}>
          {/* Farm Status */}
          <View style={styles.registryBox}>
            <Text style={styles.registryBoxTitle}>🌾 Farm Status</Text>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>Soil Health</Text><Text style={styles.registryGridVal}>78/100</Text></View>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>NDVI</Text><Text style={styles.registryGridVal}>0.84</Text></View>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>Vegetation</Text><Text style={styles.registryGridVal}>Moderate</Text></View>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>Water Stress</Text><Text style={styles.registryGridVal}>Low</Text></View>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>Disease Risk</Text><Text style={[styles.registryGridVal, { color: "#eab308" }]}>Medium</Text></View>
          </View>

          {/* Market */}
          <View style={styles.registryBox}>
            <Text style={styles.registryBoxTitle}>📈 Market</Text>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>Carbon Price</Text><Text style={styles.registryGridVal}>₹950/ICU</Text></View>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>Today's Trend</Text><Text style={[styles.registryGridVal, { color: "#16a34a" }]}>+18.2%</Text></View>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>Best Buyer</Text><Text style={styles.registryGridVal}>GreenEarth Inc</Text></View>
            <View style={styles.registryGridRow}><Text style={styles.registryGridLbl}>Credits Avail.</Text><Text style={styles.registryGridVal}>{carbonCredits} ICU</Text></View>
          </View>
        </View>
      </View>

      {/* FOUR KPI CARDS */}
      <View style={styles.kpiCardsRow}>
        {/* Total Credits */}
        <View style={styles.kpiBlock}>
          <View style={[styles.kpiIconContainer, { backgroundColor: "#dcfce7" }]}>
            <Ionicons name="leaf-outline" size={20} color="#16a34a" />
          </View>
          <Text style={styles.kpiBlockVal}>{carbonCredits} ICU</Text>
          <Text style={styles.kpiBlockLbl}>Total Carbon Credits</Text>
          <Text style={[styles.kpiBlockTrend, { color: "#16a34a" }]}>▲ +12.4% this month</Text>
        </View>

        {/* Sustainability Score */}
        <View style={styles.kpiBlock}>
          <View style={[styles.kpiIconContainer, { backgroundColor: "#e0f2fe" }]}>
            <Ionicons name="star-outline" size={20} color="#0284c7" />
          </View>
          <Text style={styles.kpiBlockVal}>{Math.round(sustainabilityScore)}%</Text>
          <Text style={styles.kpiBlockLbl}>Sustainability Score</Text>
          <Text style={[styles.kpiBlockTrend, { color: "#0284c7" }]}>Live Score Rating</Text>
        </View>
      </View>

      <View style={styles.kpiCardsRow}>
        {/* Estimated Income */}
        <View style={styles.kpiBlock}>
          <View style={[styles.kpiIconContainer, { backgroundColor: "#fef3c7" }]}>
            <Ionicons name="wallet-outline" size={20} color="#d97706" />
          </View>
          <Text style={styles.kpiBlockVal}>{formatCurrency(estimatedIncome)}</Text>
          <Text style={styles.kpiBlockLbl}>Estimated Carbon Income</Text>
          <Text style={[styles.kpiBlockTrend, { color: "#d97706" }]}>Market Projective Rate</Text>
        </View>

        {/* ESG Ratings Score */}
        <View style={styles.kpiBlock}>
          <View style={[styles.kpiIconContainer, { backgroundColor: "#f3e8ff" }]}>
            <Ionicons name="shield-checkmark-outline" size={20} color="#7c3aed" />
          </View>
          <Text style={styles.kpiBlockVal}>{esgScore}/100</Text>
          <Text style={styles.kpiBlockLbl}>ESG Ratings Score</Text>
          <Text style={[styles.kpiBlockTrend, { color: "#7c3aed" }]}>▲ +4.2% Rating</Text>
        </View>
      </View>

      {/* QUICK ACCESS PANEL */}
      <View style={styles.quickAccessCard}>
        <Text style={styles.quickAccessTitle}>Quick Access Panel</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickAccessRow}>
          <TouchableOpacity style={[styles.quickAccessBtn, { backgroundColor: "#10b981" }]} onPress={() => router.push("/(tabs)/assessment")}>
            <Ionicons name="calculator-outline" size={16} color="#fff" />
            <Text style={styles.quickAccessBtnText}>Assessment</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.quickAccessBtn, { backgroundColor: "#34d399" }]} onPress={() => router.push("/maps/satellite-intelligence")}>
            <Ionicons name="globe-outline" size={16} color="#fff" />
            <Text style={styles.quickAccessBtnText}>Satellite NDVI</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.quickAccessBtn, { backgroundColor: "#f59e0b" }]} onPress={() => router.push("/marketplace")}>
            <Ionicons name="cart-outline" size={16} color="#fff" />
            <Text style={styles.quickAccessBtnText}>Marketplace</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.quickAccessBtn, { backgroundColor: "#8b5cf6" }]} onPress={() => router.push("/schemes/schemes")}>
            <Ionicons name="journal-outline" size={16} color="#fff" />
            <Text style={styles.quickAccessBtnText}>Schemes</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.quickAccessBtn, { backgroundColor: "#64748b" }]} onPress={() => router.push("/reports/reports")}>
            <Ionicons name="document-text-outline" size={16} color="#fff" />
            <Text style={styles.quickAccessBtnText}>PDF Reports</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* LATEST ASSESSMENT DETAILS */}
      <View style={styles.latestCard}>
        <View style={styles.latestTitleRow}>
          <View>
            <Text style={styles.latestTitle}>Latest Assessment Details</Text>
            <Text style={styles.latestSub}>
              {latestAssessment ? latestAssessment.crop_type : "Rice"} Crop • {latestAssessment ? latestAssessment.state : "Karnataka"} State Region
            </Text>
          </View>
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedBadgeText}>VERIFIED</Text>
          </View>
        </View>

        <View style={styles.latestGrid}>
          <View style={styles.latestCol}>
            <Text style={styles.latestVal}>{latestAssessment ? latestAssessment.farm_size : "12"} Acres</Text>
            <Text style={styles.latestLbl}>Farm Size</Text>
          </View>
          <View style={styles.latestCol}>
            <Text style={styles.latestVal}>{latestAssessment ? latestAssessment.carbon_credits : "72"} ICU</Text>
            <Text style={styles.latestLbl}>Credits Earned</Text>
          </View>
          <View style={styles.latestCol}>
            <Text style={styles.latestVal}>{latestAssessment ? latestAssessment.esg_score : "94"}/100</Text>
            <Text style={styles.latestLbl}>ESG Rating</Text>
          </View>
        </View>
      </View>

      {/* SEQUESTRATION CHART */}
      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Sequestration Growth</Text>
        <Text style={styles.chartSub}>Carbon Credit history across assessment logs</Text>
        <LineChart
          data={chartData}
          width={chartWidth - 52}
          height={isLarge ? 220 : 180}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
      </View>

      {/* ACTIVITY TIMELINE */}
      <View style={styles.timelineCard}>
        <Text style={styles.timelineTitle}>Activity Timeline</Text>
        <Text style={styles.timelineSub}>Latest carbon credit transactions</Text>

        <View style={styles.timelineItem}>
          <View style={[styles.timelineDotBg, { backgroundColor: "#dcfce7" }]}>
            <Ionicons name="calculator-outline" size={16} color="#16a34a" />
          </View>
          <View style={styles.timelineItemText}>
            <Text style={styles.timelineItemTitle}>Carbon Assessment Completed</Text>
            <Text style={styles.timelineItemSub}>Green Farmer • Karnataka Region</Text>
          </View>
        </View>

        <View style={styles.timelineItem}>
          <View style={[styles.timelineDotBg, { backgroundColor: "#e0f2fe" }]}>
            <Ionicons name="sync-outline" size={16} color="#0284c7" />
          </View>
          <View style={styles.timelineItemText}>
            <Text style={styles.timelineItemTitle}>Satellite NDVI Synced</Text>
            <Text style={styles.timelineItemSub}>Vegetation health index verified</Text>
          </View>
        </View>

        <View style={styles.timelineItem}>
          <View style={[styles.timelineDotBg, { backgroundColor: "#fef3c7" }]}>
            <Ionicons name="checkmark-done" size={16} color="#d97706" />
          </View>
          <View style={styles.timelineItemText}>
            <Text style={styles.timelineItemTitle}>Carbon Credits Verified</Text>
            <Text style={styles.timelineItemSub}>ICU credits successfully minted</Text>
          </View>
        </View>
      </View>

      {/* AI AGRONOMIC INSIGHTS */}
      <View style={styles.aiInsightsCard}>
        <View style={styles.aiInsightsHeader}>
          <Ionicons name="leaf-outline" size={20} color="#fff" />
          <Text style={styles.aiInsightsHeaderTitle}>AI Agronomic Insights</Text>
        </View>
        <Text style={styles.aiInsightsSub}>Eco-friendly yield prediction advice</Text>
        <Text style={styles.aiInsightsQuote}>
          "Your current Karnataka Rice farm index shows optimal NDVI indices. We predict a 24% increase in Carbon Credit potential next cycle if you maintain drip irrigation schedules."
        </Text>
        <TouchableOpacity style={styles.aiInsightsBtn} onPress={() => router.push("/(tabs)/assessment")}>
          <Text style={styles.aiInsightsBtnText}>View AI Recommendations</Text>
          <Ionicons name="arrow-forward" size={16} color="#052e2e" />
        </TouchableOpacity>
      </View>

      {/* MARKETPLACE EXCHANGE */}
      <View style={styles.marketCard}>
        <Text style={styles.marketTitle}>Marketplace Exchange</Text>
        <Text style={styles.marketSub}>Live credit exchange pricing index</Text>
        <View style={styles.marketGrid}>
          <View style={styles.marketCol}>
            <Text style={styles.marketVal}>₹950 / Credit</Text>
            <Text style={styles.marketLbl}>Live Value</Text>
          </View>
          <View style={styles.marketCol}>
            <Text style={[styles.marketVal, { color: "#16a34a" }]}>+18.2%</Text>
            <Text style={styles.marketLbl}>Market Trend</Text>
          </View>
          <View style={styles.marketCol}>
            <Text style={styles.marketVal}>120K Credits</Text>
            <Text style={styles.marketLbl}>24h Volume</Text>
          </View>
        </View>
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const getStyles = (isLarge: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0fdf4",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
  loadingText: {
    marginTop: 12,
    color: "#047857",
    fontSize: isLarge ? 18 : 15,
    fontWeight: "600",
  },
  hero: {
    paddingTop: 65,
    paddingHorizontal: 22,
    paddingBottom: 35,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  welcomeText: {
    color: "#bbf7d0",
    fontSize: isLarge ? 16 : 13,
    fontWeight: "600",
  },
  title: {
    color: "#fff",
    fontSize: isLarge ? 32 : 28,
    fontWeight: "900",
    marginTop: 2,
  },
  brand: {
    color: "#4ade80",
    fontWeight: "800",
    letterSpacing: 2,
    fontSize: isLarge ? 15 : 12,
    marginTop: 4,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  bellBtn: {
    position: "relative",
    padding: 6,
    marginRight: 10,
  },
  bellBadge: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 99,
    backgroundColor: "#ef4444",
  },
  profileBtn: {
    padding: 4,
  },
  avatarContainer: {
    width: isLarge ? 48 : 42,
    height: isLarge ? 48 : 42,
    borderRadius: 99,
    backgroundColor: "#34d399",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  avatarText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: isLarge ? 16 : 14,
  },
  checkBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 14,
    height: 14,
    borderRadius: 99,
    backgroundColor: "#22c55e",
    borderWidth: 1.5,
    borderColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  badgesRow: {
    flexDirection: "row",
    marginTop: 18,
  },
  weatherBadge: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 8,
  },
  weatherBadgeText: {
    color: "#ffffff",
    fontSize: isLarge ? 14 : 11,
    fontWeight: "700",
  },
  demoBanner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    padding: isLarge ? 18 : 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e3e5",
  },
  demoLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  demoText: {
    marginLeft: 10,
    fontSize: isLarge ? 15 : 12,
    color: "#047857",
    fontWeight: "700",
  },
  demoBadge: {
    backgroundColor: "#dcfce7",
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#16a34a",
  },
  demoBadgeText: {
    color: "#16a34a",
    fontWeight: "800",
    fontSize: isLarge ? 14 : 11,
  },
  alertsCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    padding: isLarge ? 26 : 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.02,
    shadowRadius: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: isLarge ? 20 : 16,
    fontWeight: "800",
    color: "#064e3b",
    marginLeft: 8,
  },
  alertItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0fdf4",
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderLeftWidth: 4,
  },
  alertText: {
    marginLeft: 8,
    fontSize: isLarge ? 14 : 11,
    color: "#065f46",
    fontWeight: "600",
    flex: 1,
  },
  greenBanner: {
    backgroundColor: "#10b981",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    padding: isLarge ? 24 : 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greenBannerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  calculatorIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#dcfce7",
    justifyContent: "center",
    alignItems: "center",
  },
  greenBannerTextCol: {
    marginLeft: 12,
  },
  greenBannerTitle: {
    color: "#fff",
    fontSize: isLarge ? 19 : 16,
    fontWeight: "800",
  },
  greenBannerSub: {
    color: "#dcfce7",
    fontSize: isLarge ? 14 : 11,
    fontWeight: "600",
    marginTop: 2,
  },
  arrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 99,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  impactCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    padding: isLarge ? 26 : 20,
  },
  impactTitleRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  impactTitle: {
    fontSize: isLarge ? 21 : 18,
    fontWeight: "800",
    color: "#064e3b",
  },
  impactSub: {
    color: "#047857",
    fontSize: isLarge ? 14 : 11,
    fontWeight: "600",
    marginTop: 2,
    marginBottom: 16,
  },
  impactGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  impactCol: {
    width: "23%",
    alignItems: "center",
  },
  impactVal: {
    fontSize: isLarge ? 19 : 16,
    fontWeight: "800",
    color: "#064e3b",
    marginTop: 6,
  },
  impactLbl: {
    fontSize: isLarge ? 12 : 9,
    color: "#047857",
    fontWeight: "700",
    marginTop: 2,
    textAlign: "center",
  },
  registryCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    padding: isLarge ? 26 : 20,
  },
  registryTitle: {
    fontSize: isLarge ? 21 : 18,
    fontWeight: "800",
    color: "#064e3b",
  },
  registrySub: {
    color: "#047857",
    fontSize: isLarge ? 14 : 11,
    fontWeight: "600",
    marginTop: 2,
    marginBottom: 16,
  },
  registryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  registryBox: {
    width: "48%",
    backgroundColor: "#f0fdf4",
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  registryBoxTitle: {
    fontSize: isLarge ? 14 : 11,
    fontWeight: "800",
    color: "#047857",
    marginBottom: 8,
  },
  registryGridRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 2,
  },
  registryGridLbl: {
    fontSize: isLarge ? 12 : 9,
    color: "#047857",
    fontWeight: "600",
  },
  registryGridVal: {
    fontSize: isLarge ? 12 : 9,
    color: "#064e3b",
    fontWeight: "700",
  },
  kpiCardsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginTop: 10,
  },
  kpiBlock: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 16,
    elevation: 1,
  },
  kpiIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  kpiBlockVal: {
    fontSize: isLarge ? 21 : 18,
    fontWeight: "900",
    color: "#064e3b",
  },
  kpiBlockLbl: {
    fontSize: isLarge ? 12 : 9,
    color: "#047857",
    fontWeight: "700",
    marginTop: 4,
  },
  kpiBlockTrend: {
    fontSize: isLarge ? 12 : 9,
    fontWeight: "700",
    marginTop: 6,
  },
  quickAccessCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    padding: 16,
  },
  quickAccessTitle: {
    fontSize: isLarge ? 17 : 14,
    fontWeight: "800",
    color: "#064e3b",
    marginBottom: 12,
  },
  quickAccessRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  quickAccessBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 99,
    marginRight: 8,
  },
  quickAccessBtnText: {
    color: "#fff",
    fontSize: isLarge ? 14 : 11,
    fontWeight: "700",
    marginLeft: 6,
  },
  latestCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    padding: 20,
  },
  latestTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  latestTitle: {
    fontSize: isLarge ? 17 : 14,
    fontWeight: "800",
    color: "#064e3b",
  },
  latestSub: {
    fontSize: isLarge ? 13 : 10,
    color: "#047857",
    fontWeight: "600",
    marginTop: 2,
  },
  verifiedBadge: {
    backgroundColor: "#dcfce7",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#22c55e",
  },
  verifiedBadgeText: {
    color: "#16a34a",
    fontSize: isLarge ? 12 : 9,
    fontWeight: "800",
  },
  latestGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  latestCol: {
    width: "30%",
    alignItems: "center",
  },
  latestVal: {
    fontSize: isLarge ? 17 : 14,
    fontWeight: "800",
    color: "#064e3b",
  },
  latestLbl: {
    fontSize: isLarge ? 12 : 9,
    color: "#047857",
    fontWeight: "700",
    marginTop: 2,
  },
  chartCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    padding: 20,
  },
  chartTitle: {
    fontSize: isLarge ? 20 : 16,
    fontWeight: "800",
    color: "#064e3b",
  },
  chartSub: {
    fontSize: isLarge ? 14 : 11,
    color: "#047857",
    fontWeight: "600",
    marginBottom: 16,
  },
  chart: {
    borderRadius: 16,
  },
  timelineCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    padding: 20,
  },
  timelineTitle: {
    fontSize: isLarge ? 20 : 16,
    fontWeight: "800",
    color: "#064e3b",
  },
  timelineSub: {
    fontSize: isLarge ? 14 : 11,
    color: "#047857",
    fontWeight: "600",
    marginBottom: 16,
  },
  timelineItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  timelineDotBg: {
    width: 32,
    height: 32,
    borderRadius: 99,
    justifyContent: "center",
    alignItems: "center",
  },
  timelineItemText: {
    marginLeft: 12,
  },
  timelineItemTitle: {
    fontSize: isLarge ? 15 : 12,
    fontWeight: "800",
    color: "#064e3b",
  },
  timelineItemSub: {
    fontSize: isLarge ? 12 : 9,
    color: "#047857",
    fontWeight: "600",
    marginTop: 1,
  },
  aiInsightsCard: {
    backgroundColor: "#047857",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    padding: 20,
  },
  aiInsightsHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  aiInsightsHeaderTitle: {
    color: "#fff",
    fontSize: isLarge ? 17 : 14,
    fontWeight: "800",
    marginLeft: 8,
  },
  aiInsightsSub: {
    color: "#a7f3d0",
    fontSize: isLarge ? 12 : 9,
    fontWeight: "600",
    marginTop: 2,
    marginBottom: 12,
  },
  aiInsightsQuote: {
    color: "#fff",
    fontSize: isLarge ? 14 : 11,
    fontStyle: "italic",
    lineHeight: 18,
    fontWeight: "600",
    marginBottom: 14,
  },
  aiInsightsBtn: {
    backgroundColor: "#22c55e",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  aiInsightsBtnText: {
    color: "#052e2e",
    fontSize: isLarge ? 15 : 12,
    fontWeight: "800",
  },
  marketCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    padding: 20,
  },
  marketTitle: {
    fontSize: isLarge ? 20 : 16,
    fontWeight: "800",
    color: "#064e3b",
  },
  marketSub: {
    fontSize: isLarge ? 14 : 11,
    color: "#047857",
    fontWeight: "600",
    marginBottom: 16,
  },
  marketGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fef3c7",
    padding: 16,
    borderRadius: 16,
  },
  marketCol: {
    width: "30%",
    alignItems: "center",
  },
  marketVal: {
    fontSize: isLarge ? 16 : 13,
    fontWeight: "800",
    color: "#064e3b",
  },
  marketLbl: {
    fontSize: isLarge ? 11 : 8,
    color: "#d97706",
    fontWeight: "700",
    marginTop: 4,
  },
});
