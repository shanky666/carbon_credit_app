import React, {
    useState
} from "react";

import {
    Alert,
    ScrollView,
    StyleSheet,
    Switch,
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

import {
    useRouter,
} from "expo-router";

import {
    analyzeFarm,
} from "../services/api";

export default function Analysis() {

   const [state, setState] =
    useState("Karnataka");

  const [irrigation, setIrrigation] =
    useState("drip");

  const [fertilizerUsage, setFertilizerUsage] =
    useState("low");

  const router = useRouter();

  const [cropType, setCropType] =
    useState("Rice");

  const [farmSize, setFarmSize] =
    useState("12");

  const [soilScore, setSoilScore] =
    useState("78");

  const [temperature, setTemperature] =
    useState("32");

  const [rainfall, setRainfall] =
    useState("68");

  const [organic, setOrganic] =
    useState(true);

  const [loading, setLoading] =
    useState(false);

  // ANALYSIS

  
  const handleAnalysis = async () => {
  try {
    setLoading(true);

    console.log("REQUEST SENT");
    console.log({
      crop_type: cropType,
      farm_size: Number(farmSize),
      soil_score: Number(soilScore),
      organic,
      state,
      irrigation,
      fertilizer_usage: fertilizerUsage,
    });

    const result = await analyzeFarm({
      crop_type: cropType,

      farm_size: Number(farmSize),

      soil_score: Number(soilScore),

      organic,

      state,

      irrigation,

      fertilizer_usage: fertilizerUsage,
    });

    console.log(result);

    Alert.alert(
      "Analysis Complete",
      "AI sustainability analysis generated successfully."
    );

    router.push("/carbon/impact");

  } catch (error) {

    console.log(error);

    Alert.alert(
      "Error",
      "Backend connection failed."
    );

  } finally {

    setLoading(false);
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
          AI ANALYSIS
        </Text>

        <Text style={styles.title}>
          Farm Sustainability Intelligence
        </Text>

        <Text style={styles.subtitle}>
          Analyze soil, climate and regenerative farming performance using AI.
        </Text>

      </LinearGradient>

      {/* FORM */}

      <View style={styles.formCard}>

        <Text style={styles.sectionTitle}>
          Farm Details
        </Text>

        {/* CROP */}

        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Crop Type
          </Text>

          <TextInput
            value={cropType}
            onChangeText={setCropType}
            placeholder="Rice"
            placeholderTextColor="#94a3b8"
            style={styles.input}
          />

        </View>

        {/* FARM SIZE */}

        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Farm Size (Acres)
          </Text>

          <TextInput
            value={farmSize}
            onChangeText={setFarmSize}
            placeholder="12"
            keyboardType="numeric"
            placeholderTextColor="#94a3b8"
            style={styles.input}
          />

        </View>

        {/* SOIL */}

        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Soil Health Score
          </Text>

          <TextInput
            value={soilScore}
            onChangeText={setSoilScore}
            placeholder="78"
            keyboardType="numeric"
            placeholderTextColor="#94a3b8"
            style={styles.input}
          />

        </View>

        {/* TEMP */}

        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Temperature (°C)
          </Text>

          <TextInput
            value={temperature}
            onChangeText={setTemperature}
            placeholder="32"
            keyboardType="numeric"
            placeholderTextColor="#94a3b8"
            style={styles.input}
          />

        </View>

        {/* RAIN */}

        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Rainfall (mm)
          </Text>

          <TextInput
            value={rainfall}
            onChangeText={setRainfall}
            placeholder="68"
            keyboardType="numeric"
            placeholderTextColor="#94a3b8"
            style={styles.input}
          />

        </View>

        {/* ORGANIC */}

        <View style={styles.switchRow}>

          <View>

            <Text style={styles.label}>
              Organic Farming
            </Text>

            <Text style={styles.switchText}>
              Enables better carbon scoring
            </Text>

          </View>

          <Switch
            value={organic}
            onValueChange={setOrganic}
            trackColor={{
              false: "#cbd5e1",
              true: "#22c55e",
            }}
          />

        </View>

      </View>

      {/* AI SECTION */}

      <View style={styles.aiCard}>

        <View style={styles.aiTop}>

          <Ionicons
            name="sparkles"
            size={24}
            color="#fff"
          />

          <Text style={styles.aiTitle}>
            AI Recommendations
          </Text>

        </View>

        <Text style={styles.aiText}>
          AI evaluates sustainability, carbon sequestration,
          ESG performance and regenerative agriculture potential.
        </Text>

      </View>

      {/* SATELLITE */}

      <View style={styles.satelliteCard}>

        <Ionicons
          name="earth"
          size={42}
          color="#22c55e"
        />

        <Text style={styles.satelliteTitle}>
          NDVI Satellite Validation
        </Text>

        <Text style={styles.satelliteText}>
          Satellite intelligence validates vegetation density
          and regenerative farming performance.
        </Text>

      </View>

      {/* BUTTON */}

      <TouchableOpacity
        style={styles.button}
        onPress={handleAnalysis}
        disabled={loading}
      >

        <Ionicons
          name="leaf"
          size={22}
          color="#fff"
        />

        <Text style={styles.buttonText}>
          {
            loading
              ? "Analyzing..."
              : "Start AI Analysis"
          }
        </Text>

      </TouchableOpacity>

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

    fontSize: 34,

    fontWeight: "900",

    lineHeight: 42,
  },

  subtitle: {

    marginTop: 14,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,

    fontSize: 15,
  },

  formCard: {

    marginHorizontal: 20,

    marginTop: -34,

    backgroundColor: "#fff",

    borderRadius: 30,

    padding: 24,

    elevation: 4,
  },

  sectionTitle: {

    fontSize: 24,

    fontWeight: "900",

    color: "#052e2e",

    marginBottom: 24,
  },

  inputGroup: {

    marginBottom: 20,
  },

  label: {

    color: "#052e2e",

    fontWeight: "800",

    marginBottom: 10,

    fontSize: 15,
  },

  input: {

    backgroundColor: "#f0fdf4",

    borderRadius: 18,

    paddingHorizontal: 18,

    paddingVertical: 16,

    fontSize: 15,

    color: "#052e2e",
  },

  switchRow: {

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    marginTop: 10,
  },

  switchText: {

    marginTop: 6,

    color: "#047857",

    fontSize: 13,
  },

  aiCard: {

    marginHorizontal: 20,

    marginTop: 28,

    backgroundColor: "#065f46",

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

    fontSize: 15,
  },

  satelliteCard: {

    marginHorizontal: 20,

    marginTop: 28,

    backgroundColor: "#fff",

    borderRadius: 30,

    padding: 28,

    alignItems: "center",

    elevation: 4,
  },

  satelliteTitle: {

    marginTop: 18,

    fontSize: 22,

    fontWeight: "900",

    color: "#052e2e",
  },

  satelliteText: {

    marginTop: 14,

    textAlign: "center",

    color: "#047857",

    lineHeight: 24,
  },

  button: {

    marginHorizontal: 20,

    marginTop: 34,

    backgroundColor: "#16a34a",

    borderRadius: 24,

    paddingVertical: 22,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",
  },

  buttonText: {

    color: "#fff",

    fontWeight: "900",

    fontSize: 17,

    marginLeft: 10,
  },
});