import React, {
  useState,
} from "react";

import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  LinearGradient,
} from "expo-linear-gradient";

export default function CarbonCalculator() {

  const [farmSize, setFarmSize] =
    useState("10");

  const [soilScore, setSoilScore] =
    useState("78");

  const [result, setResult] =
    useState<any>(null);

  const calculateImpact = () => {

    const acres =
      Number(farmSize);

    const soil =
      Number(soilScore);

    const credits =
      Math.round(
        (acres * soil) / 10
      );

    const co2 =
      (
        credits * 0.35
      ).toFixed(2);

    const esg =
      Math.min(
        100,
        soil + 12
      );

    const income =
      credits * 75;

    setResult({

      credits,

      co2,

      esg,

      income,
    });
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
          CARBON ENGINE
        </Text>

        <Text style={styles.title}>
          Real-Time Carbon Calculator
        </Text>

        <Text style={styles.subtitle}>
          Estimate sustainability performance and regenerative agriculture impact.
        </Text>

      </LinearGradient>

      {/* FORM */}

      <View style={styles.card}>

        {/* FARM */}

        <Text style={styles.label}>
          Farm Size (Acres)
        </Text>

        <TextInput
          style={styles.input}
          value={farmSize}
          onChangeText={setFarmSize}
          keyboardType="numeric"
          placeholder="10"
          placeholderTextColor="#94a3b8"
        />

        {/* SOIL */}

        <Text style={styles.label}>
          Soil Health Score
        </Text>

        <TextInput
          style={styles.input}
          value={soilScore}
          onChangeText={setSoilScore}
          keyboardType="numeric"
          placeholder="78"
          placeholderTextColor="#94a3b8"
        />

        {/* BUTTON */}

        <TouchableOpacity
          style={styles.button}
          onPress={calculateImpact}
        >

          <Ionicons
            name="calculator"
            size={22}
            color="#fff"
          />

          <Text style={styles.buttonText}>
            Calculate Sustainability
          </Text>

        </TouchableOpacity>

      </View>

      {/* RESULTS */}

      {

        result && (

          <View style={styles.resultCard}>

            <Text style={styles.resultTitle}>
              Sustainability Results
            </Text>

            <View style={styles.resultRow}>

              <Text style={styles.resultLabel}>
                Carbon Credits
              </Text>

              <Text style={styles.resultValue}>
                {result.credits}
              </Text>

            </View>

            <View style={styles.resultRow}>

              <Text style={styles.resultLabel}>
                CO₂ Offset
              </Text>

              <Text style={styles.resultValue}>
                {result.co2} Tons
              </Text>

            </View>

            <View style={styles.resultRow}>

              <Text style={styles.resultLabel}>
                ESG Score
              </Text>

              <Text style={styles.resultValue}>
                {result.esg}/100
              </Text>

            </View>

            <View style={styles.resultRow}>

              <Text style={styles.resultLabel}>
                Estimated Income
              </Text>

              <Text style={styles.resultValue}>
                ₹{result.income}
              </Text>

            </View>

          </View>
        )
      }

      {/* FINAL */}

      <View style={styles.infoCard}>

        <Ionicons
          name="sparkles"
          size={28}
          color="#22c55e"
        />

        <Text style={styles.infoTitle}>
          AI Sustainability Intelligence
        </Text>

        <Text style={styles.infoText}>
          ARKASHINE evaluates regenerative agriculture performance,
          ESG sustainability and carbon sequestration opportunities.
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

  card: {

    backgroundColor: "#fff",

    marginHorizontal: 20,

    marginTop: 30,

    borderRadius: 30,

    padding: 24,

    elevation: 4,
  },

  label: {

    marginBottom: 10,

    marginTop: 18,

    fontWeight: "800",

    color: "#052e2e",
  },

  input: {

    backgroundColor: "#f0fdf4",

    borderRadius: 18,

    padding: 16,

    color: "#052e2e",
  },

  button: {

    marginTop: 28,

    backgroundColor: "#16a34a",

    borderRadius: 20,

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

  resultCard: {

    backgroundColor: "#fff",

    marginHorizontal: 20,

    marginTop: 28,

    borderRadius: 30,

    padding: 24,

    elevation: 4,
  },

  resultTitle: {

    fontSize: 24,

    fontWeight: "900",

    color: "#052e2e",

    marginBottom: 24,
  },

  resultRow: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginBottom: 18,
  },

  resultLabel: {

    color: "#047857",

    fontSize: 15,
  },

  resultValue: {

    fontWeight: "900",

    color: "#052e2e",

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

    marginTop: 16,
  },

  infoText: {

    marginTop: 14,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,
  },
});