import React, {
    useEffect,
    useState,
} from "react";

import {Alert,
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
    shareAsync,
} from "expo-sharing";

import {
    documentDirectory,
    downloadAsync,
} from "expo-file-system/legacy";

import {
    buildPdfReportUrl,
    getAnalyticsSummary,
    getCarbonHistory,
} from "../../services/api";

export default function Reports() {
  const { width } = useWindowDimensions();
  const isLarge = width > 768;
  const styles = getStyles(isLarge);


  const [reports, setReports] =
    useState<any[]>([]);

  const [summary, setSummary] =
    useState<any>(null);

  const [isDownloading, setIsDownloading] =
    useState(false);

  useEffect(() => {

    loadReports();

  }, []);

  const loadReports = async () => {

    try {

      const history =
        await getCarbonHistory();

      const analytics =
        await getAnalyticsSummary();

      setReports(history);

      setSummary(analytics);

    } catch (error) {

      console.log(error);
    }
  };

  const downloadReport = async (item: any) => {
    if (!item) {
      return;
    }

    setIsDownloading(true);

    try {
      const reportPayload = {
        farmer_name:
          item.crop_type
            ? `${item.crop_type} Farmer`
            : "Arkashine Climate Partner",
        crop_type: item.crop_type || "Carbon Crop",
        state: item.state || "Unknown",
        carbon_credits:
          item.carbon_credits ?? 0,
        soil_score:
          item.soil_score ?? 0,
        esg_score:
          item.esg_score ?? 0,
        sustainability_score:
          item.sustainability_score ??
          item.esg_score ??
          0,
        yearly_projection:
          item.yearly_projection ?? 0,
        co2_offset:
          item.co2_offset ?? 0,
        verification_status:
          item.verification_status ||
          item.verification ||
          summary?.verification_status ||
          "AI VERIFIED",
        carbon_credit_potential:
          item.carbon_credit_potential ||
          "Medium",
      };

      const url = buildPdfReportUrl(reportPayload);
      const fileUri = `${documentDirectory}report_${item.id ?? Date.now()}.pdf`;

      const downloadResult = await downloadAsync(
        url,
        fileUri
      );

      await shareAsync(downloadResult.uri, {
        mimeType: "application/pdf",
      });
    } catch (error) {
      console.log("Report download error:", error);
      Alert.alert(
        "Download failed",
        "Unable to download or open the report."
      );
    } finally {
      setIsDownloading(false);
    }
  };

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
          REPORT CENTER
        </Text>

        <Text style={styles.title}>
          Sustainability Reports
        </Text>

        <Text style={styles.subtitle}>
          AI-powered ESG analytics and regenerative agriculture intelligence reports.
        </Text>

      </LinearGradient>

      {/* OVERVIEW */}

      <View style={styles.overview}>

        <View style={styles.overviewCard}>

          <Ionicons
            name="leaf"
            size={isLarge ? 32 : 28}
            color="#22c55e"
          />

          <Text style={styles.overviewValue}>
            {summary?.total_carbon_credits || 0}
          </Text>

          <Text style={styles.overviewLabel}>
            Total Credits
          </Text>

        </View>

        <View style={styles.overviewCard}>

          <Ionicons
            name="earth"
            size={isLarge ? 32 : 28}
            color="#34d399"
          />

          <Text style={styles.overviewValue}>
            {summary?.average_esg_score || 0}
          </Text>

          <Text style={styles.overviewLabel}>
            Avg ESG
          </Text>

        </View>

      </View>

      {/* REPORTS */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Generated Reports
        </Text>

        {

          reports.map(
            (
              item
            ) => (

              <View
                key={item.id}
                style={styles.reportCard}
              >

                {/* TOP */}

                <View style={styles.topRow}>

                  <View>

                    <Text style={styles.reportTitle}>
                      {item.crop_type}
                    </Text>

                    <Text style={styles.reportDate}>
                      {item.date}
                    </Text>

                  </View>

                  <View style={styles.badge}>

                    <Text style={styles.badgeText}>
                      {item.verification_status ||
                        item.verification ||
                        "AI VERIFIED"}
                    </Text>

                  </View>

                </View>

                {/* GRID */}

                <View style={styles.grid}>

                  <View style={styles.gridBox}>

                    <Text style={styles.gridValue}>
                      {item.carbon_credits}
                    </Text>

                    <Text style={styles.gridLabel}>
                      Credits
                    </Text>

                  </View>

                  <View style={styles.gridBox}>

                    <Text style={styles.gridValue}>
                      {item.esg_score}
                    </Text>

                    <Text style={styles.gridLabel}>
                      ESG Score
                    </Text>

                  </View>

                </View>

                {/* EXTRA */}

                <View style={styles.infoSection}>

                  <View style={styles.infoRow}>

                    <Text style={styles.infoLabel}>
                      Yearly Projection
                    </Text>

                    <Text style={styles.infoValue}>
                      Rs {item.yearly_projection}
                    </Text>

                  </View>

                  <View style={styles.infoRow}>

                    <Text style={styles.infoLabel}>
                      CO₂ Offset
                    </Text>

                    <Text style={styles.infoValue}>
                      {item.co2_offset ?? 0} Tons
                    </Text>

                  </View>

                </View>

                {/* BUTTON */}

                <TouchableOpacity
                  style={styles.button}
                  onPress={() => downloadReport(item)}
                  disabled={isDownloading}
                >

                  <Ionicons
                    name="download"
                    size={isLarge ? 26 : 22}
                    color="#fff"
                  />

                  <Text style={styles.buttonText}>
                    Download Report
                  </Text>

                </TouchableOpacity>

              </View>
            ))
        }

      </View>

      {/* AI */}

      <View style={styles.aiCard}>

        <Ionicons
          name="sparkles"
          size={30}
          color="#22c55e"
        />

        <Text style={styles.aiTitle}>
          AI Sustainability Analytics
        </Text>

        <Text style={styles.aiText}>
          ARKASHINE AI generates sustainability projections,
          regenerative agriculture intelligence and carbon ecosystem evaluations.
        </Text>

      </View>

      <View style={{
        height: 120,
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

    paddingTop: 80,

    paddingBottom: 40,

    paddingHorizontal: 22,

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

    fontSize: isLarge ? 37 : 34,

    fontWeight: "900",

    lineHeight: 42,
  },

  subtitle: {

    marginTop: 14,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,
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

    padding: isLarge ? 30 : 24,

    alignItems: "center",

    elevation: 4,
  },

  overviewValue: {

    marginTop: 12,

    fontSize: isLarge ? 33 : 30,

    fontWeight: "900",

    color: "#052e2e",
  },

  overviewLabel: {

    marginTop: 8,

    color: "#047857",
  },

  section: {

    marginTop: 34,

    paddingHorizontal: 20,
  },

  sectionTitle: {

    fontSize: isLarge ? 31 : 28,

    fontWeight: "900",

    color: "#052e2e",

    marginBottom: 24,
  },

  reportCard: {

    backgroundColor: "#fff",

    borderRadius: 30,

    padding: isLarge ? 30 : 24,

    marginBottom: 24,

    elevation: 4,
  },

  topRow: {

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "flex-start",
  },

  reportTitle: {

    fontSize: isLarge ? 25 : 22,

    fontWeight: "900",

    color: "#052e2e",
  },

  reportDate: {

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

    fontSize: isLarge ? 14 : 11,
  },

  grid: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginTop: 24,
  },

  gridBox: {

    width: "48%",

    backgroundColor: "#f0fdf4",

    borderRadius: 20,

    padding: isLarge ? 26 : 20,

    alignItems: "center",
  },

  gridValue: {

    fontSize: isLarge ? 31 : 28,

    fontWeight: "900",

    color: "#052e2e",
  },

  gridLabel: {

    marginTop: 10,

    color: "#047857",
  },

  infoSection: {

    marginTop: 24,
  },

  infoRow: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginBottom: 16,
  },

  infoLabel: {

    color: "#047857",
  },

  infoValue: {

    fontWeight: "900",

    color: "#052e2e",
  },

  button: {

    marginTop: 28,

    backgroundColor: "#16a34a",

    borderRadius: 22,

    paddingVertical: 18,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",
  },

  buttonText: {

    color: "#fff",

    fontWeight: "900",

    marginLeft: 10,
  },

  aiCard: {

    backgroundColor: "#065f46",

    marginHorizontal: 20,

    marginTop: 10,

    borderRadius: 30,

    padding: isLarge ? 32 : 26,
  },

  aiTitle: {

    color: "#fff",

    fontSize: isLarge ? 25 : 22,

    fontWeight: "900",

    marginTop: 18,
  },

  aiText: {

    marginTop: 14,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,
  },
});
