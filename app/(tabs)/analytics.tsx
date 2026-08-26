import React from "react";
import {ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View, useWindowDimensions} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { COLORS } from "../../constants/Theme";

export default function Analytics() {
  const { width } = useWindowDimensions();
  const isLarge = width > 768;
  const styles = getStyles(isLarge);

  const router = useRouter();

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* HERO */}
      <LinearGradient
        colors={[
          "#052e2e",
          "#065f46",
        ]}
        style={styles.hero}
      >
        <Text style={styles.brand}>
          AI ANALYTICS
        </Text>
        <Text style={styles.title}>
          Sustainability Intelligence
        </Text>
        <Text style={styles.subtitle}>
          AI-driven regenerative agriculture and carbon intelligence analytics.
        </Text>
      </LinearGradient>

      {/* QUICK LINKS FOR ANALYTICS */}
      <View style={styles.quickLinksGrid}>
        <TouchableOpacity style={styles.quickLinkCard} onPress={() => router.push('/carbon/calculator')}>
          <View style={[styles.quickLinkIconBg, { backgroundColor: '#dcfce7' }]}>
            <Ionicons name="calculator" size={isLarge ? 24 : 20} color="#16a34a" />
          </View>
          <Text style={styles.quickLinkText}>Calculator</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickLinkCard} onPress={() => router.push('/carbon/history')}>
          <View style={[styles.quickLinkIconBg, { backgroundColor: '#e0f2fe' }]}>
            <Ionicons name="time" size={isLarge ? 24 : 20} color="#0284c7" />
          </View>
          <Text style={styles.quickLinkText}>History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickLinkCard} onPress={() => router.push('/reports/reports')}>
          <View style={[styles.quickLinkIconBg, { backgroundColor: '#f3e8ff' }]}>
            <Ionicons name="document-text" size={isLarge ? 24 : 20} color="#7c3aed" />
          </View>
          <Text style={styles.quickLinkText}>Reports</Text>
        </TouchableOpacity>
      </View>

      {/* OVERVIEW */}
      <View style={styles.overviewRow}>
        {/* ESG */}
        <View style={styles.overviewCard}>
          <Ionicons
            name="earth"
            size={isLarge ? 32 : 28}
            color="#34d399"
          />
          <Text style={styles.overviewValue}>
            91
          </Text>
          <Text style={styles.overviewLabel}>
            ESG Score
          </Text>
        </View>

        {/* NDVI */}
        <View style={styles.overviewCard}>
          <Ionicons
            name="leaf"
            size={isLarge ? 32 : 28}
            color="#22c55e"
          />
          <Text style={styles.overviewValue}>
            0.82
          </Text>
          <Text style={styles.overviewLabel}>
            NDVI Health
          </Text>
        </View>
      </View>

      {/* CARBON ANALYTICS */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          Carbon Intelligence
        </Text>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>
            Carbon Credits Generated
          </Text>
          <Text style={styles.metricValue}>
            72
          </Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>
            Carbon Sequestration
          </Text>
          <Text style={styles.metricValue}>
            630kg CO₂
          </Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>
            Sustainability Rating
          </Text>
          <Text style={styles.metricValue}>
            Excellent
          </Text>
        </View>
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
            AI Sustainability Insights
          </Text>
        </View>
        <Text style={styles.aiText}>
          AI analysis indicates strong regenerative agriculture performance,
          improved vegetation density and positive long-term sustainability trends.
        </Text>
      </View>

      {/* MONITORING */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Climate Monitoring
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
                Water Efficiency
              </Text>
              <Text style={styles.monitorSub}>
                Smart irrigation performance stable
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
                Soil Fertility
              </Text>
              <Text style={styles.monitorSub}>
                Organic carbon improving steadily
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
              name="trending-up"
              size={isLarge ? 28 : 24}
              color="#f59e0b"
            />
            <View style={{
              marginLeft: 14,
            }}>
              <Text style={styles.monitorTitle}>
                Carbon Growth
              </Text>
              <Text style={styles.monitorSub}>
                Positive carbon credit trend detected
              </Text>
            </View>
          </View>
          <Text style={styles.monitorStatus}>
            ACTIVE
          </Text>
        </View>
      </View>

      {/* FINAL */}
      <View style={styles.finalCard}>
        <Text style={styles.finalTitle}>
          Sustainability Summary
        </Text>
        <Text style={styles.finalText}>
          ARKASHINE AI analytics combines NDVI monitoring,
          climate intelligence, carbon analysis and regenerative
          agriculture insights into one unified sustainability platform.
        </Text>
      </View>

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
    paddingTop: 70,
    paddingHorizontal: 22,
    paddingBottom: 42,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  brand: {
    color: "#bbf7d0",
    fontWeight: "800",
    letterSpacing: 3,
    marginBottom: 12,
  },
  title: {
    color: "#fff",
    fontSize: isLarge ? 33 : 30,
    fontWeight: "900",
    lineHeight: 38,
  },
  subtitle: {
    marginTop: 14,
    color: "rgba(255,255,255,0.82)",
    lineHeight: 24,
    fontSize: isLarge ? 18 : 15,
  },
  quickLinksGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 16,
  },
  quickLinkCard: {
    width: "30%",
    backgroundColor: "#ffffff",
    borderRadius: 20,
    paddingVertical: 14,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  quickLinkIconBg: {
    width: 40,
    height: isLarge ? 48 : 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  quickLinkText: {
    fontSize: isLarge ? 15 : 12,
    fontWeight: "700",
    color: "#064e3b",
  },
  overviewRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 20,
  },
  overviewCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: isLarge ? 26 : 20,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  overviewValue: {
    marginTop: 8,
    fontSize: isLarge ? 29 : 26,
    fontWeight: "900",
    color: "#064e3b",
  },
  overviewLabel: {
    marginTop: 6,
    color: "#047857",
    fontSize: isLarge ? 16 : 13,
  },
  card: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: isLarge ? 28 : 22,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  cardTitle: {
    fontSize: isLarge ? 21 : 18,
    fontWeight: "800",
    color: "#064e3b",
    marginBottom: 16,
  },
  metricRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  metricLabel: {
    color: "#047857",
    fontSize: isLarge ? 17 : 14,
  },
  metricValue: {
    color: "#064e3b",
    fontWeight: "800",
    fontSize: isLarge ? 18 : 15,
  },
  aiCard: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: "#065f46",
    borderRadius: 24,
    padding: isLarge ? 28 : 22,
  },
  aiTop: {
    flexDirection: "row",
    alignItems: "center",
  },
  aiTitle: {
    color: "#fff",
    fontSize: isLarge ? 19 : 16,
    fontWeight: "800",
    marginLeft: 10,
  },
  aiText: {
    marginTop: 12,
    color: "rgba(255,255,255,0.82)",
    lineHeight: 22,
    fontSize: isLarge ? 17 : 14,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: isLarge ? 23 : 20,
    fontWeight: "800",
    color: "#064e3b",
    marginBottom: 16,
  },
  monitorCard: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: isLarge ? 22 : 16,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  monitorLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  monitorTitle: {
    color: "#064e3b",
    fontSize: isLarge ? 18 : 15,
    fontWeight: "800",
  },
  monitorSub: {
    marginTop: 4,
    color: "#047857",
    fontSize: isLarge ? 15 : 12,
  },
  monitorStatus: {
    color: "#16a34a",
    fontWeight: "800",
    fontSize: isLarge ? 15 : 12,
  },
  finalCard: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: isLarge ? 28 : 22,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  finalTitle: {
    fontSize: isLarge ? 21 : 18,
    fontWeight: "800",
    color: "#064e3b",
  },
  finalText: {
    marginTop: 12,
    lineHeight: 22,
    color: "#475569",
    fontSize: isLarge ? 17 : 14,
  },
});