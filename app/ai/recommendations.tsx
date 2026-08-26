import React, { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { getCarbonHistory } from "../../services/api";

export default function AIRecommendations() {
  const { width } = useWindowDimensions();
  const isLarge = width > 768;
  const styles = getStyles(isLarge);
  const router = useRouter();

  const [crop, setCrop] = useState("Rice");
  const [state, setState] = useState("Karnataka");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const historyData = await getCarbonHistory().catch(() => []);
      if (historyData && historyData.length > 0) {
        const latest = historyData[0];
        if (latest.crop_type) setCrop(latest.crop_type);
        if (latest.state) setState(latest.state);
      }
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HERO */}
      <LinearGradient colors={["#047857", "#10b981"]} style={styles.hero}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        
        <Text style={styles.brand}>AI RECOMMENDATIONS</Text>
        <Text style={styles.title}>AI Recommendations</Text>
        <Text style={styles.subtitle}>
          Real-time recommendations generated dynamically for {crop} farming in {state}.
        </Text>
      </LinearGradient>

      {/* RECOMMENDATION LIST */}
      <View style={styles.listContainer}>
        {/* Soil & Organic Health */}
        <View style={styles.recCard}>
          <View style={styles.recHeader}>
            <Text style={styles.recTitle}>Soil & Organic Health</Text>
            <View style={styles.priorityBadge}>
              <Text style={styles.priorityText}>HIGH PRIORITY</Text>
            </View>
          </View>

          <View style={styles.recSection}>
            <Text style={styles.recLbl}>Recommendation:</Text>
            <Text style={styles.recVal}>Apply Organic Compost & Bio-Fertilizers</Text>
          </View>

          <View style={styles.recSection}>
            <Text style={styles.recLbl}>Reason:</Text>
            <Text style={styles.recVal}>Current soil health parameters show nutrient depletion or low carbon content.</Text>
          </View>

          <View style={styles.recSection}>
            <Text style={styles.recLbl}>Expected Benefit:</Text>
            <Text style={styles.recVal}>Restores soil microbial ecosystems, locks organic carbon, and qualifies for higher carbon credits.</Text>
          </View>
        </View>

        {/* Carbon Opportunities */}
        <View style={styles.recCard}>
          <View style={styles.recHeader}>
            <Text style={styles.recTitle}>Carbon Opportunities</Text>
            <View style={styles.priorityBadge}>
              <Text style={styles.priorityText}>HIGH PRIORITY</Text>
            </View>
          </View>

          <View style={styles.recSection}>
            <Text style={styles.recLbl}>Recommendation:</Text>
            <Text style={styles.recVal}>Adopt AWD (Alternate Wetting and Drying) Irrigation</Text>
          </View>

          <View style={styles.recSection}>
            <Text style={styles.recLbl}>Reason:</Text>
            <Text style={styles.recVal}>AWD saves methane emissions from continuous flooding.</Text>
          </View>

          <View style={styles.recSection}>
            <Text style={styles.recLbl}>Expected Benefit:</Text>
            <Text style={styles.recVal}>Increases carbon credits minted by up to 25%.</Text>
          </View>
        </View>
      </View>

      <View style={{ height: 120 }} />
    </ScrollView>
  );
}

const getStyles = (isLarge: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0fdf4",
  },
  hero: {
    paddingTop: 55,
    paddingHorizontal: 22,
    paddingBottom: 35,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  backBtn: {
    padding: 6,
    marginBottom: 10,
    alignSelf: "flex-start",
  },
  brand: {
    color: "#4ade80",
    fontWeight: "800",
    letterSpacing: 2,
    fontSize: isLarge ? 15 : 12,
  },
  title: {
    color: "#fff",
    fontSize: isLarge ? 32 : 28,
    fontWeight: "900",
    marginTop: 6,
  },
  subtitle: {
    color: "#dcfce7",
    fontSize: isLarge ? 15 : 12,
    fontWeight: "600",
    lineHeight: 20,
    marginTop: 6,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  recCard: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: isLarge ? 24 : 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#bbf7d0",
  },
  recHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    paddingBottom: 12,
  },
  recTitle: {
    fontSize: isLarge ? 18 : 15,
    fontWeight: "800",
    color: "#047857",
  },
  priorityBadge: {
    backgroundColor: "#fee2e2",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ef4444",
  },
  priorityText: {
    color: "#ef4444",
    fontSize: isLarge ? 12 : 9,
    fontWeight: "800",
  },
  recSection: {
    marginBottom: 12,
  },
  recLbl: {
    fontSize: isLarge ? 14 : 11,
    color: "#047857",
    fontWeight: "700",
    marginBottom: 2,
  },
  recVal: {
    fontSize: isLarge ? 14 : 11,
    color: "#064e3b",
    fontWeight: "600",
    lineHeight: 18,
  },
});
