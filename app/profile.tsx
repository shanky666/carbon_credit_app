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
import { getCarbonHistory, getAnalyticsSummary } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { width } = useWindowDimensions();
  const isLarge = width > 768;
  const styles = getStyles(isLarge);
  const router = useRouter();
  const { user, logout } = useAuth();

  const [history, setHistory] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const historyData = await getCarbonHistory().catch(() => []);
      if (historyData && Array.isArray(historyData)) {
        setHistory(historyData);
      }
      const summaryData = await getAnalyticsSummary().catch(() => null);
      if (summaryData) setSummary(summaryData);
    } catch (e) {
      console.log(e);
    }
  };

  // User profile definition (Green Farmer is the authenticated user)
  const LOGGED_IN_USER = {
    name: user?.name || "Green Farmer",
    email: user?.email || "farmer@climatehub.org",
    state: user?.state || "Karnataka",
    crop_type: user?.crop_type || "Rice",
    farm_size: user?.farm_size || 12
  };

  const hasAssessments = history.length > 0;
  const totalCredits = hasAssessments
    ? history.reduce((sum, item) => sum + (Number(item.carbon_credits) || 0), 0)
    : 371.89;

  const avgEsgScore = hasAssessments
    ? (history.reduce((sum, item) => sum + (Number(item.esg_score) || 0), 0) / history.length).toFixed(1)
    : "74.1";

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* HEADER HERO */}
      <LinearGradient colors={["#047857", "#10b981"]} style={styles.hero}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        
        <View style={styles.profileHeaderRow}>
          <View style={styles.avatarBox}>
            <Text style={styles.avatarText}>GF</Text>
            <View style={styles.checkBadge}>
              <Ionicons name="checkmark" size={12} color="#fff" />
            </View>
          </View>
          <View style={styles.profileTextCol}>
            <Text style={styles.name}>{LOGGED_IN_USER.name}</Text>
            <Text style={styles.subtitle}>Regenerative Farmer • Verified Partner</Text>
          </View>
        </View>
      </LinearGradient>

      {/* CARBON NEUTRAL GOAL */}
      <View style={styles.goalCard}>
        <View style={styles.goalHeaderRow}>
          <Text style={styles.goalTitle}>Carbon Neutral Goal</Text>
          <Text style={styles.goalPercent}>18% Achieved</Text>
        </View>
        
        {/* Simple segment progress bar */}
        <View style={styles.progressBar}>
          <View style={[styles.progressSegment, { backgroundColor: "#22c55e" }]} />
          <View style={[styles.progressSegment, { backgroundColor: "#22c55e" }]} />
          <View style={[styles.progressSegment, { backgroundColor: "#e2e8f0" }]} />
          <View style={[styles.progressSegment, { backgroundColor: "#e2e8f0" }]} />
          <View style={[styles.progressSegment, { backgroundColor: "#e2e8f0" }]} />
          <View style={[styles.progressSegment, { backgroundColor: "#e2e8f0" }]} />
          <View style={[styles.progressSegment, { backgroundColor: "#e2e8f0" }]} />
          <View style={[styles.progressSegment, { backgroundColor: "#e2e8f0" }]} />
          <View style={[styles.progressSegment, { backgroundColor: "#e2e8f0" }]} />
          <View style={[styles.progressSegment, { backgroundColor: "#e2e8f0" }]} />
        </View>

        <View style={styles.goalStatsGrid}>
          <View style={styles.goalStatCol}>
            <Text style={styles.goalStatVal}>2030</Text>
            <Text style={styles.goalStatLbl}>Target Year</Text>
          </View>
          <View style={styles.goalStatCol}>
            <Text style={styles.goalStatVal}>132</Text>
            <Text style={styles.goalStatLbl}>Trees Needed</Text>
          </View>
          <View style={styles.goalStatCol}>
            <Text style={styles.goalStatVal}>21 ICU</Text>
            <Text style={styles.goalStatLbl}>Credits Needed</Text>
          </View>
          <View style={styles.goalStatCol}>
            <Text style={styles.goalStatVal}>18 Months</Text>
            <Text style={styles.goalStatLbl}>Est. Time</Text>
          </View>
        </View>
      </View>

      {/* FARM PROFILE DETAILS */}
      <View style={styles.detailsCard}>
        <View style={styles.detailsHeaderRow}>
          <View>
            <Text style={styles.detailsTitle}>Farm Profile Details</Text>
            <Text style={styles.detailsSub}>Registered agricultural metrics</Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>Edit</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.detailsList}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLbl}>Email Address</Text>
            <Text style={styles.detailVal}>{LOGGED_IN_USER.email}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLbl}>Farm Size</Text>
            <Text style={styles.detailVal}>{LOGGED_IN_USER.farm_size} Acres</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLbl}>Crop Type</Text>
            <Text style={styles.detailVal}>{LOGGED_IN_USER.crop_type}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLbl}>Location State</Text>
            <Text style={styles.detailVal}>{LOGGED_IN_USER.state}, India</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLbl}>Total Credits Earned</Text>
            <Text style={[styles.detailVal, { color: "#22c55e", fontWeight: "900" }]}>{totalCredits} ICU</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLbl}>Avg ESG Score</Text>
            <Text style={[styles.detailVal, { color: "#34d399", fontWeight: "900" }]}>{avgEsgScore}/100</Text>
          </View>
        </View>
      </View>

      
      {/* SIGN OUT BUTTON */}
      <View style={{ marginHorizontal: 20, marginTop: 10 }}>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#fef2f2',
            borderWidth: 1,
            borderColor: '#fca5a5',
            paddingVertical: 14,
            borderRadius: 16,
          }}
          onPress={async () => {
            await logout();
            router.replace('/login');
          }}
        >
          <Ionicons name="log-out-outline" size={20} color="#ef4444" style={{ marginRight: 8 }} />
          <Text style={{ color: '#ef4444', fontWeight: '800', fontSize: 15 }}>Sign Out</Text>
        </TouchableOpacity>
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
  profileHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarBox: {
    width: isLarge ? 64 : 54,
    height: isLarge ? 64 : 54,
    borderRadius: 99,
    backgroundColor: "#34d399",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  avatarText: {
    color: "#fff",
    fontSize: isLarge ? 22 : 18,
    fontWeight: "800",
  },
  checkBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 99,
    backgroundColor: "#22c55e",
    borderWidth: 1.5,
    borderColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  profileTextCol: {
    marginLeft: 14,
  },
  name: {
    color: "#fff",
    fontSize: isLarge ? 26 : 22,
    fontWeight: "900",
  },
  subtitle: {
    color: "#bbf7d0",
    fontSize: isLarge ? 14 : 11,
    fontWeight: "600",
    marginTop: 2,
  },
  goalCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    padding: isLarge ? 26 : 20,
  },
  goalHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  goalTitle: {
    fontSize: isLarge ? 18 : 15,
    fontWeight: "800",
    color: "#047857",
  },
  goalPercent: {
    color: "#22c55e",
    fontWeight: "800",
    fontSize: isLarge ? 15 : 12,
  },
  progressBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  progressSegment: {
    height: 8,
    width: "9%",
    borderRadius: 99,
  },
  goalStatsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  goalStatCol: {
    alignItems: "center",
    width: "24%",
  },
  goalStatVal: {
    fontSize: isLarge ? 16 : 13,
    fontWeight: "800",
    color: "#047857",
  },
  goalStatLbl: {
    fontSize: isLarge ? 11 : 8,
    color: "#047857",
    fontWeight: "700",
    marginTop: 4,
    textAlign: "center",
  },
  detailsCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    padding: isLarge ? 26 : 20,
  },
  detailsHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  detailsTitle: {
    fontSize: isLarge ? 18 : 15,
    fontWeight: "800",
    color: "#047857",
  },
  detailsSub: {
    fontSize: isLarge ? 13 : 10,
    color: "#047857",
    fontWeight: "600",
    marginTop: 2,
  },
  editBtn: {
    backgroundColor: "#f1f5f9",
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#bbf7d0",
  },
  editBtnText: {
    color: "#475569",
    fontSize: isLarge ? 14 : 11,
    fontWeight: "800",
  },
  detailsList: {
    marginTop: 4,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  detailLbl: {
    fontSize: isLarge ? 14 : 11,
    color: "#047857",
    fontWeight: "700",
  },
  detailVal: {
    fontSize: isLarge ? 14 : 11,
    color: "#064e3b",
    fontWeight: "800",
  },
});
