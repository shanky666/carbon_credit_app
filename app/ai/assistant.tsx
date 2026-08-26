import React, {
  useState,
} from "react";

import {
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

export default function Assistant() {

  const responses = [

    "AI detected strong regenerative farming performance and improved soil sustainability.",

    "NDVI vegetation intelligence indicates healthy crop density and carbon sequestration potential.",

    "Organic farming practices are improving ESG sustainability scores and carbon marketplace eligibility.",

    "AI climate analysis recommends water conservation and drip irrigation optimization.",

    "Sustainability intelligence predicts long-term regenerative agriculture growth opportunities.",

    "Carbon sequestration potential increased through regenerative agriculture practices.",

    "AI monitoring detected positive climate resilience and vegetation stability improvements.",
  ];

  const [message, setMessage] =
    useState(
      responses[0]
    );

  const [refreshCount, setRefreshCount] =
    useState(1);

  const refreshAI = () => {

    const randomMessage =

      responses[
        Math.floor(
          Math.random() *
          responses.length
        )
      ];

    setMessage(randomMessage);

    setRefreshCount(
      refreshCount + 1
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
          AI ENGINE
        </Text>

        <Text style={styles.title}>
          Climate Intelligence Assistant
        </Text>

        <Text style={styles.subtitle}>
          AI-powered sustainability guidance and regenerative agriculture intelligence.
        </Text>

      </LinearGradient>

      {/* AI MESSAGE */}

      <View style={styles.messageCard}>

        <View style={styles.topRow}>

          <View style={styles.iconBox}>

            <Ionicons
              name="sparkles"
              size={34}
              color="#22c55e"
            />

          </View>

          <View style={{
            flex: 1,
            marginLeft: 16,
          }}>

            <Text style={styles.aiName}>
              ARKASHINE AI
            </Text>

            <Text style={styles.aiStatus}>
              Sustainability Intelligence Active
            </Text>

          </View>

        </View>

        <Text style={styles.message}>
          {message}
        </Text>

      </View>

      {/* AI ANALYTICS */}

      <View style={styles.analyticsCard}>

        <Text style={styles.analyticsTitle}>
          AI Monitoring Metrics
        </Text>

        <View style={styles.analyticsGrid}>

          <View style={styles.analyticsBox}>

            <Text style={styles.analyticsValue}>
              91
            </Text>

            <Text style={styles.analyticsLabel}>
              ESG Score
            </Text>

          </View>

          <View style={styles.analyticsBox}>

            <Text style={styles.analyticsValue}>
              72
            </Text>

            <Text style={styles.analyticsLabel}>
              Credits
            </Text>

          </View>

        </View>

        <View style={styles.analyticsGrid}>

          <View style={styles.analyticsBox}>

            <Text style={styles.analyticsValue}>
              2.5T
            </Text>

            <Text style={styles.analyticsLabel}>
              CO₂ Offset
            </Text>

          </View>

          <View style={styles.analyticsBox}>

            <Text style={styles.analyticsValue}>
              {refreshCount}
            </Text>

            <Text style={styles.analyticsLabel}>
              AI Refresh
            </Text>

          </View>

        </View>

      </View>

      {/* ACTIONS */}

      <View style={styles.actions}>

        {/* REFRESH */}

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={refreshAI}
        >

          <Ionicons
            name="refresh"
            size={22}
            color="#fff"
          />

          <Text style={styles.primaryText}>
            Refresh AI Analysis
          </Text>

        </TouchableOpacity>

        {/* STATUS */}

        <TouchableOpacity
          style={styles.secondaryButton}
        >

          <Ionicons
            name="checkmark-circle"
            size={22}
            color="#052e2e"
          />

          <Text style={styles.secondaryText}>
            AI Status Active
          </Text>

        </TouchableOpacity>

      </View>

      {/* FINAL */}

      <View style={styles.infoCard}>

        <Ionicons
          name="globe"
          size={30}
          color="#22c55e"
        />

        <Text style={styles.infoTitle}>
          Climate-Tech Intelligence
        </Text>

        <Text style={styles.infoText}>
          ARKASHINE AI integrates sustainability analytics,
          NDVI vegetation intelligence, regenerative agriculture monitoring
          and ESG ecosystem evaluation into one connected climate-tech platform.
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

  messageCard: {

    backgroundColor: "#fff",

    marginHorizontal: 20,

    marginTop: 30,

    borderRadius: 30,

    padding: 24,

    elevation: 5,
  },

  topRow: {

    flexDirection: "row",

    alignItems: "center",
  },

  iconBox: {

    width: 72,

    height: 72,

    borderRadius: 24,

    backgroundColor: "#dcfce7",

    justifyContent: "center",

    alignItems: "center",
  },

  aiName: {

    fontSize: 22,

    fontWeight: "900",

    color: "#052e2e",
  },

  aiStatus: {

    marginTop: 6,

    color: "#16a34a",

    fontWeight: "700",
  },

  message: {

    marginTop: 28,

    color: "#475569",

    lineHeight: 28,

    fontSize: 16,
  },

  analyticsCard: {

    backgroundColor: "#fff",

    marginHorizontal: 20,

    marginTop: 30,

    borderRadius: 30,

    padding: 24,

    elevation: 5,
  },

  analyticsTitle: {

    fontSize: 24,

    fontWeight: "900",

    color: "#052e2e",

    marginBottom: 24,
  },

  analyticsGrid: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginBottom: 18,
  },

  analyticsBox: {

    width: "48%",

    backgroundColor: "#f0fdf4",

    borderRadius: 22,

    padding: 22,

    alignItems: "center",
  },

  analyticsValue: {

    fontSize: 28,

    fontWeight: "900",

    color: "#052e2e",
  },

  analyticsLabel: {

    marginTop: 10,

    color: "#047857",
  },

  actions: {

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

  infoCard: {

    backgroundColor: "#065f46",

    marginHorizontal: 20,

    marginTop: 30,

    borderRadius: 30,

    padding: 26,
  },

  infoTitle: {

    color: "#fff",

    fontSize: 22,

    fontWeight: "900",

    marginTop: 18,
  },

  infoText: {

    marginTop: 14,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,
  },
});