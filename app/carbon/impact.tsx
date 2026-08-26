import React, {
    useEffect,
    useState,
} from "react";

import {
    ActivityIndicator,
    Alert,
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import {
    Ionicons,
} from "@expo/vector-icons";

import {
    LinearGradient,
} from "expo-linear-gradient";

import {
    shareAsync,
} from "expo-sharing";

import {
    documentDirectory,
    downloadAsync,
} from "expo-file-system/legacy";

import {
    useRouter,
} from "expo-router";

import {
    buildPdfReportUrl,
    getAnalyticsSummary,
    getCarbonHistory,
} from "../../services/api";

export default function CarbonImpact() {

  const router = useRouter();

  const [history, setHistory] =
    useState<any[]>([]);

  const [summary, setSummary] =
    useState<any>(null);

  const [isGenerating, setIsGenerating] =
    useState(false);

  useEffect(() => {

    loadData();

  }, []);

  const generatePdfReport = async () => {
    if (!summary) {
      Alert.alert(
        "Report generation unavailable",
        "Summary data is still loading."
      );
      return;
    }

    setIsGenerating(true);

    try {
      const reportPayload = {
        farmer_name:
          history?.[0]?.crop_type
            ? `${history[0].crop_type} Farmer`
            : "Arkashine Climate Partner",
        crop_type:
          history?.[0]?.crop_type || "Carbon Crop",
        state:
          history?.[0]?.state || "Unknown",
        carbon_credits:
          summary.total_carbon_credits ?? 0,
        esg_score:
          summary.average_esg_score ?? 0,
        total_yearly_projection:
          summary.total_yearly_projection ?? 0,
        co2_offset:
          summary.co2_offset || "0.0 Tons",
        sustainability_duration:
          summary.sustainability_duration ?? 0,
        verification_status:
          summary.verification_status || "AI VERIFIED",
      };

      const url = buildPdfReportUrl(reportPayload);
      const fileUri = `${documentDirectory}carbon_report.pdf`;

      const downloadResult = await downloadAsync(
        url,
        fileUri
      );

      await shareAsync(downloadResult.uri, {
        mimeType: "application/pdf",
      });
    } catch (error) {
      console.log("PDF generation error:", error);
      Alert.alert(
        "PDF generation failed",
        "Unable to generate or open the PDF report."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const loadData = async () => {

    try {

      const historyData =
        await getCarbonHistory();

      const summaryData =
        await getAnalyticsSummary();

      setHistory(historyData);

      setSummary(summaryData);

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* HERO */}

      <ImageBackground
        source={{
          uri:
            "https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=1200&q=80",
        }}
        style={styles.hero}
      >

        <LinearGradient
          colors={[
            "rgba(0,0,0,0.25)",
            "rgba(0,0,0,0.82)",
          ]}
          style={styles.overlay}
        >

          <Text style={styles.brand}>
            CARBON IMPACT
          </Text>

          <Text style={styles.title}>
            Sustainability Intelligence
          </Text>

          <Text style={styles.subtitle}>
            AI-powered ESG insights, regenerative farming impact and carbon sequestration analysis.
          </Text>

        </LinearGradient>

      </ImageBackground>

      {/* OVERVIEW */}

      <View style={styles.overview}>

        {/* CARBON */}

        <View style={styles.overviewCard}>

          <Ionicons
            name="leaf"
            size={28}
            color="#22c55e"
          />

          <Text style={styles.overviewValue}>
            {
              summary?.total_carbon_credits ?? 0
            }
          </Text>

          <Text style={styles.overviewLabel}>
            Carbon Credits
          </Text>

        </View>

        {/* ESG */}

        <View style={styles.overviewCard}>

          <Ionicons
            name="earth"
            size={28}
            color="#34d399"
          />

          <Text style={styles.overviewValue}>
            {
              summary?.average_esg_score ?? 0
            }
          </Text>

          <Text style={styles.overviewLabel}>
            ESG Score
          </Text>

        </View>

      </View>

      {/* YEARLY IMPACT */}

      <View style={styles.impactCard}>

        <Text style={styles.impactLabel}>
          YEARLY SUSTAINABILITY PROJECTION
        </Text>

        <Text style={styles.impactValue}>
          ₹{
            summary?.total_yearly_projection ?? 0
          }
        </Text>

        <Text style={styles.impactText}>
          Estimated regenerative agriculture income generated through verified carbon ecosystem participation.
        </Text>

      </View>

      {/* AI INSIGHTS */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          AI Climate Intelligence
        </Text>

        <View style={styles.aiCard}>

          <View style={styles.aiTop}>

            <Ionicons
              name="sparkles"
              size={26}
              color="#fff"
            />

            <Text style={styles.aiTitle}>
              Sustainability Analysis
            </Text>

          </View>

          <Text style={styles.aiText}>
            AI monitoring indicates strong regenerative farming performance,
            improved vegetation density and positive carbon sequestration trends.
          </Text>

          <View style={styles.aiGrid}>

            <View style={styles.aiBox}>

              <Text style={styles.aiBoxValue}>
                {
                  summary?.co2_offset || "2.5 Tons"
                }
              </Text>

              <Text style={styles.aiBoxLabel}>
                CO₂ Offset
              </Text>

            </View>

            <View style={styles.aiBox}>




              <Text style={styles.aiBoxValue}>
                {
                  summary?.sustainability_duration || 5
                } yrs
              </Text>
              <Text style={styles.aiBoxLabel}>
                Sustainability Duration
              </Text>

            </View>

          </View>

        </View>

      </View>

      {/* SATELLITE */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          NDVI Satellite Validation
        </Text>

        <ImageBackground
          source={{
            uri:
              "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200&q=80",
          }}
          style={styles.satelliteCard}
          imageStyle={{
            borderRadius: 30,
          }}
        >

          <LinearGradient
            colors={[
              "transparent",
              "rgba(0,0,0,0.8)",
            ]}
            style={styles.satelliteOverlay}
          >

            <Ionicons
              name="globe"
              size={40}
              color="#22c55e"
            />

            <Text style={styles.satelliteTitle}>
              Vegetation Monitoring Active
            </Text>

            <Text style={styles.satelliteText}>
              NDVI intelligence validates crop density,
              vegetation growth and sustainability health.
            </Text>

          </LinearGradient>

        </ImageBackground>

      </View>

      {/* MARKET VALUE */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Carbon Marketplace Value
        </Text>

        <View style={styles.marketCard}>

          <View style={styles.marketRow}>

            <Text style={styles.marketLabel}>
              Credit Value
            </Text>

            <Text style={styles.marketValue}>
              ₹{
                summary?.total_yearly_projection || 54000
              }
            </Text>

          </View>

          <View style={styles.marketRow}>

            <Text style={styles.marketLabel}>
              Buyer Trust Score
            </Text>

            <Text style={styles.marketValue}>
              {
                summary?.average_esg_score || 91
              }/100
            </Text>

          </View>

          <View style={styles.marketRow}>

            <Text style={styles.marketLabel}>
              Verification Status
            </Text>

            <Text style={styles.marketValue}>
              {
                summary?.verification_status || "ESG VERIFIED"
              }
            </Text>

          </View>

          <View style={styles.marketRow}>

            <Text style={styles.marketLabel}>
              Sustainability Duration
            </Text>

            <Text style={styles.marketValue}>
              {
                summary?.sustainability_duration || 5
              } Years
            </Text>

          </View>

        </View>

      </View>

      {/* ACTIONS */}

      <View style={styles.section}>

        {/* REPORT */}

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={generatePdfReport}
          disabled={isGenerating}
        >

          {isGenerating ? (
            <ActivityIndicator
              size="small"
              color="#fff"
            />
          ) : (
            <Ionicons
              name="document-text"
              size={22}
              color="#fff"
            />
          )}

          <Text style={styles.primaryButtonText}>
            {isGenerating ? "Generating PDF..." : "Generate Report"}
          </Text>

        </TouchableOpacity>

        {/* MARKET */}

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() =>
            router.push("/(tabs)/marketplace")
          }
        >

          <Ionicons
            name="cart"
            size={22}
            color="#052e2e"
          />

          <Text style={styles.secondaryButtonText}>
            Open Marketplace
          </Text>

        </TouchableOpacity>

      </View>

      {/* HISTORY */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Recent Sustainability Reports
        </Text>

        {

          history.length === 0 ? (

            <View style={styles.emptyCard}>

              <Ionicons
                name="folder-open"
                size={50}
                color="#94a3b8"
              />

              <Text style={styles.emptyTitle}>
                No Reports Found
              </Text>

              <Text style={styles.emptyText}>
                Generate AI analysis reports to track sustainability performance.
              </Text>

            </View>

          ) : (

            history.map(
              (
                item,
                index
              ) => (

                <View
                  key={index}
                  style={styles.historyCard}
                >

                  <View style={styles.historyTop}>

                    <View>

                      <Text style={styles.historyTitle}>
                        {
                          item.crop_type ||
                          "Climate Report"
                        }
                      </Text>

                      <Text style={styles.historyDate}>
                        {
                          item.created_at ||
                          "Recent"
                        }
                      </Text>

                    </View>

                    <View style={styles.badge}>

                      <Text style={styles.badgeText}>
                        VERIFIED
                      </Text>

                    </View>

                  </View>

                  <View style={styles.historyGrid}>

                    <View style={styles.historyBox}>

                      <Text style={styles.historyValue}>
                        {
                          item.carbon_credits || 0
                        }
                      </Text>

                      <Text style={styles.historyLabel}>
                        Credits
                      </Text>

                    </View>

                    <View style={styles.historyBox}>

                      <Text style={styles.historyValue}>
                        {
                          item.esg_score || 0
                        }
                      </Text>

                      <Text style={styles.historyLabel}>
                        ESG
                      </Text>

                    </View>

                  </View>

                </View>
              ))
          )
        }

      </View>

      {/* FINAL */}

      <View style={styles.finalCard}>

        <Text style={styles.finalTitle}>
          Regenerative Agriculture Intelligence
        </Text>

        <Text style={styles.finalText}>
          ARKASHINE combines AI climate analytics,
          NDVI vegetation validation and sustainability intelligence
          to support carbon credit ecosystems and regenerative agriculture.
        </Text>

      </View>

      <View style={{
        height: 140,
      }} />

    </ScrollView>
  );
}

const styles = StyleSheet.create({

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

    fontSize: 36,

    fontWeight: "900",

    lineHeight: 44,
  },

  subtitle: {

    marginTop: 14,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,

    fontSize: 15,
  },

  overview: {

    flexDirection: "row",

    justifyContent: "space-between",

    paddingHorizontal: 20,

    marginTop: -34,
  },

  overviewCard: {

    width: "48%",

    backgroundColor: "#fff",

    borderRadius: 28,

    padding: 24,

    alignItems: "center",

    elevation: 4,
  },

  overviewValue: {

    marginTop: 12,

    fontSize: 30,

    fontWeight: "900",

    color: "#052e2e",
  },

  overviewLabel: {

    marginTop: 8,

    color: "#047857",
  },

  impactCard: {

    marginHorizontal: 20,

    marginTop: 30,

    backgroundColor: "#065f46",

    borderRadius: 30,

    padding: 28,
  },

  impactLabel: {

    color: "#bbf7d0",

    fontWeight: "800",

    letterSpacing: 2,
  },

  impactValue: {

    marginTop: 16,

    fontSize: 42,

    fontWeight: "900",

    color: "#fff",
  },

  impactText: {

    marginTop: 14,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,
  },

  section: {

    marginTop: 34,

    paddingHorizontal: 20,
  },

  sectionTitle: {

    fontSize: 26,

    fontWeight: "900",

    color: "#052e2e",

    marginBottom: 22,
  },

  aiCard: {

    backgroundColor: "#047857",

    borderRadius: 30,

    padding: 26,
  },

  aiTop: {

    flexDirection: "row",

    alignItems: "center",
  },

  aiTitle: {

    color: "#fff",

    fontSize: 20,

    fontWeight: "900",

    marginLeft: 12,
  },

  aiText: {

    marginTop: 18,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,
  },

  aiGrid: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginTop: 26,
  },

  aiBox: {

    width: "48%",

    backgroundColor:
      "rgba(255,255,255,0.08)",

    borderRadius: 20,

    padding: 20,

    alignItems: "center",
  },

  aiBoxValue: {

    color: "#fff",

    fontSize: 28,

    fontWeight: "900",
  },

  aiBoxLabel: {

    color:
      "rgba(255,255,255,0.7)",

    marginTop: 8,
  },

  satelliteCard: {

    height: 240,

    justifyContent: "flex-end",
  },

  satelliteOverlay: {

    padding: 24,

    borderRadius: 30,
  },

  satelliteTitle: {

    color: "#fff",

    fontSize: 24,

    fontWeight: "900",

    marginTop: 16,
  },

  satelliteText: {

    marginTop: 12,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,
  },

  marketCard: {

    backgroundColor: "#fff",

    borderRadius: 30,

    padding: 26,

    elevation: 4,
  },

  marketRow: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginBottom: 18,
  },

  marketLabel: {

    color: "#047857",

    fontSize: 15,
  },

  marketValue: {

    fontWeight: "900",

    color: "#052e2e",
  },

  primaryButton: {

    backgroundColor: "#16a34a",

    borderRadius: 24,

    paddingVertical: 20,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",
  },

  primaryButtonText: {

    color: "#fff",

    fontWeight: "900",

    fontSize: 16,

    marginLeft: 10,
  },

  secondaryButton: {

    marginTop: 18,

    backgroundColor: "#dcfce7",

    borderRadius: 24,

    paddingVertical: 20,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",
  },

  secondaryButtonText: {

    color: "#052e2e",

    fontWeight: "900",

    fontSize: 16,

    marginLeft: 10,
  },

  emptyCard: {

    backgroundColor: "#fff",

    borderRadius: 30,

    padding: 40,

    alignItems: "center",
  },

  emptyTitle: {

    marginTop: 18,

    fontSize: 22,

    fontWeight: "900",

    color: "#052e2e",
  },

  emptyText: {

    marginTop: 12,

    color: "#047857",

    textAlign: "center",

    lineHeight: 24,
  },

  historyCard: {

    backgroundColor: "#fff",

    borderRadius: 28,

    padding: 24,

    marginBottom: 20,

    elevation: 4,
  },

  historyTop: {

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "flex-start",
  },

  historyTitle: {

    fontSize: 20,

    fontWeight: "900",

    color: "#052e2e",
  },

  historyDate: {

    marginTop: 8,

    color: "#047857",
  },

  badge: {

    backgroundColor: "#dcfce7",

    paddingHorizontal: 12,

    paddingVertical: 8,

    borderRadius: 999,
  },

  badgeText: {

    color: "#166534",

    fontWeight: "800",

    fontSize: 11,
  },

  historyGrid: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginTop: 24,
  },

  historyBox: {

    width: "48%",

    backgroundColor: "#f0fdf4",

    borderRadius: 20,

    padding: 18,

    alignItems: "center",
  },

  historyValue: {

    fontSize: 24,

    fontWeight: "900",

    color: "#052e2e",
  },

  historyLabel: {

    marginTop: 8,

    color: "#047857",
  },

  finalCard: {

    marginHorizontal: 20,

    marginTop: 34,

    backgroundColor: "#fff",

    borderRadius: 30,

    padding: 28,

    elevation: 4,
  },

  finalTitle: {

    fontSize: 24,

    fontWeight: "900",

    color: "#052e2e",
  },

  finalText: {

    marginTop: 16,

    color: "#475569",

    lineHeight: 24,

    fontSize: 15,
  },
});