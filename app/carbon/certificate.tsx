import React, {
  useEffect,
  useState,
} from "react";

import {
  Alert,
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
  getAnalyticsSummary,
} from "../../services/api";

export default function CarbonCertificate() {

  const [summary, setSummary] =
    useState<any>(null);

  useEffect(() => {

    loadCertificate();

  }, []);

  const loadCertificate = async () => {

    try {

      const data =
        await getAnalyticsSummary();

      setSummary(data);

    } catch (error) {

      console.log(error);
    }
  };

  const downloadCertificate = () => {

    Alert.alert(

      "Certificate Generated",

      "Sustainability certificate downloaded successfully."
    );
  };

  const shareCertificate = () => {

    Alert.alert(

      "Certificate Shared",

      "Certificate shared with ESG verification partners."
    );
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
          ESG VERIFICATION
        </Text>

        <Text style={styles.title}>
          Sustainability Certificate
        </Text>

        <Text style={styles.subtitle}>
          Verified regenerative agriculture and carbon sustainability recognition.
        </Text>

      </LinearGradient>

      {/* CERTIFICATE */}

      <View style={styles.certificateCard}>

        {/* ICON */}

        <View style={styles.iconBox}>

          <Ionicons
            name="ribbon"
            size={54}
            color="#f59e0b"
          />

        </View>

        {/* TITLE */}

        <Text style={styles.certTitle}>
          VERIFIED ESG CERTIFICATE
        </Text>

        <Text style={styles.certSubtitle}>
          Regenerative Agriculture Sustainability Program
        </Text>

        {/* DETAILS */}

        <View style={styles.detailsBox}>

          <View style={styles.row}>

            <Text style={styles.label}>
              Farmer Name
            </Text>

            <Text style={styles.value}>
              {summary?.farmer_name || "Farmer"}
            </Text>

          </View>

          <View style={styles.row}>

            <Text style={styles.label}>
              Carbon Credits
            </Text>

            <Text style={styles.value}>
              {summary?.total_carbon_credits || 0} Credits
            </Text>

          </View>

          <View style={styles.row}>

            <Text style={styles.label}>
              ESG Score
            </Text>

            <Text style={styles.value}>
              {summary?.average_esg_score || 0}/100
            </Text>

          </View>

          <View style={styles.row}>

            <Text style={styles.label}>
              CO₂ Offset
            </Text>

            <Text style={styles.value}>
              {summary?.co2_offset || 0} Tons
            </Text>

          </View>

          <View style={styles.row}>

            <Text style={styles.label}>
              Sustainability Duration
            </Text>

            <Text style={styles.value}>
              {summary?.sustainability_duration || "N/A"}
            </Text>

          </View>

          <View style={styles.row}>

            <Text style={styles.label}>
              Verification Status
            </Text>

            <Text style={styles.verified}>
              {summary?.verification_status || "PENDING"}
            </Text>

          </View>

        </View>

      </View>

      {/* BUTTONS */}

      <View style={styles.buttonSection}>

        {/* DOWNLOAD */}

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={downloadCertificate}
        >

          <Ionicons
            name="download"
            size={22}
            color="#fff"
          />

          <Text style={styles.primaryText}>
            Download Certificate
          </Text>

        </TouchableOpacity>

        {/* SHARE */}

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={shareCertificate}
        >

          <Ionicons
            name="share-social"
            size={22}
            color="#052e2e"
          />

          <Text style={styles.secondaryText}>
            Share Certificate
          </Text>

        </TouchableOpacity>

      </View>

      {/* AI */}

      <View style={styles.aiCard}>

        <Ionicons
          name="sparkles"
          size={30}
          color="#22c55e"
        />

        <Text style={styles.aiTitle}>
          AI Sustainability Verification
        </Text>

        <Text style={styles.aiText}>
          ARKASHINE AI validates regenerative agriculture practices,
          ESG performance and sustainability intelligence before certificate approval.
        </Text>

      </View>

      <View style={{
        height: 120,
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

    fontSize: 34,

    fontWeight: "900",

    lineHeight: 42,
  },

  subtitle: {

    marginTop: 14,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,
  },

  certificateCard: {

    backgroundColor: "#fff",

    marginHorizontal: 20,

    marginTop: 30,

    borderRadius: 34,

    padding: 28,

    alignItems: "center",

    elevation: 5,
  },

  iconBox: {

    width: 110,

    height: 110,

    borderRadius: 999,

    backgroundColor: "#fef3c7",

    justifyContent: "center",

    alignItems: "center",
  },

  certTitle: {

    marginTop: 24,

    fontSize: 28,

    fontWeight: "900",

    color: "#052e2e",

    textAlign: "center",
  },

  certSubtitle: {

    marginTop: 12,

    color: "#047857",

    textAlign: "center",

    lineHeight: 22,
  },

  detailsBox: {

    width: "100%",

    marginTop: 32,
  },

  row: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginBottom: 20,
  },

  label: {

    color: "#047857",

    fontSize: 15,
  },

  value: {

    color: "#052e2e",

    fontWeight: "900",
  },

  verified: {

    color: "#16a34a",

    fontWeight: "900",
  },

  buttonSection: {

    marginHorizontal: 20,

    marginTop: 30,
  },

  primaryButton: {

    backgroundColor: "#16a34a",

    borderRadius: 24,

    paddingVertical: 20,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",
  },

  primaryText: {

    color: "#fff",

    fontWeight: "900",

    marginLeft: 10,

    fontSize: 16,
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

  secondaryText: {

    color: "#052e2e",

    fontWeight: "900",

    marginLeft: 10,

    fontSize: 16,
  },

  aiCard: {

    backgroundColor: "#065f46",

    marginHorizontal: 20,

    marginTop: 30,

    borderRadius: 30,

    padding: 26,
  },

  aiTitle: {

    color: "#fff",

    fontSize: 22,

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