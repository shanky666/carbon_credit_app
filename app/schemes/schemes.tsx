import React from "react";

import {
  Linking,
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

export default function Schemes() {

  const openNABARD = () => {

    Linking.openURL(
      "https://www.nabard.org"
    );
  };

  const openPMKisan = () => {

    Linking.openURL(
      "https://pmkisan.gov.in"
    );
  };

  const openAgriculture = () => {

    Linking.openURL(
      "https://agricoop.nic.in"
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
          GOVT SUPPORT
        </Text>

        <Text style={styles.title}>
          Sustainability Schemes
        </Text>

        <Text style={styles.subtitle}>
          Government climate, agriculture and sustainability support ecosystem.
        </Text>

      </LinearGradient>

      {/* SCHEME 1 */}

      <View style={styles.schemeCard}>

        <View style={styles.topRow}>

          <View style={styles.iconBox}>

            <Ionicons
              name="leaf"
              size={32}
              color="#22c55e"
            />

          </View>

          <View style={{
            flex: 1,
            marginLeft: 16,
          }}>

            <Text style={styles.schemeTitle}>
              NABARD Green Financing
            </Text>

            <Text style={styles.schemeSubtitle}>
              Sustainable agriculture and regenerative farming support.
            </Text>

          </View>

        </View>

        <Text style={styles.schemeText}>
          Climate-focused agricultural financing programs supporting
          regenerative farming, sustainability infrastructure and
          carbon ecosystem initiatives.
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={openNABARD}
        >

          <Ionicons
            name="open"
            size={20}
            color="#fff"
          />

          <Text style={styles.primaryText}>
            Apply Loan
          </Text>

        </TouchableOpacity>

      </View>

      {/* SCHEME 2 */}

      <View style={styles.schemeCard}>

        <View style={styles.topRow}>

          <View style={styles.iconBox}>

            <Ionicons
              name="earth"
              size={32}
              color="#34d399"
            />

          </View>

          <View style={{
            flex: 1,
            marginLeft: 16,
          }}>

            <Text style={styles.schemeTitle}>
              PM-KISAN Support
            </Text>

            <Text style={styles.schemeSubtitle}>
              Farmer financial support and sustainability assistance.
            </Text>

          </View>

        </View>

        <Text style={styles.schemeText}>
          Government agricultural support system helping farmers
          improve productivity, climate resilience and sustainability adoption.
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={openPMKisan}
        >

          <Ionicons
            name="open"
            size={20}
            color="#fff"
          />

          <Text style={styles.primaryText}>
            Open Scheme
          </Text>

        </TouchableOpacity>

      </View>

      {/* SCHEME 3 */}

      <View style={styles.schemeCard}>

        <View style={styles.topRow}>

          <View style={styles.iconBox}>

            <Ionicons
              name="globe"
              size={32}
              color="#f59e0b"
            />

          </View>

          <View style={{
            flex: 1,
            marginLeft: 16,
          }}>

            <Text style={styles.schemeTitle}>
              Agriculture Ministry Programs
            </Text>

            <Text style={styles.schemeSubtitle}>
              Climate and sustainability development ecosystem.
            </Text>

          </View>

        </View>

        <Text style={styles.schemeText}>
          Explore national climate resilience programs,
          regenerative agriculture initiatives and sustainability support systems.
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={openAgriculture}
        >

          <Ionicons
            name="open"
            size={20}
            color="#fff"
          />

          <Text style={styles.primaryText}>
            Explore Programs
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
          AI Sustainability Guidance
        </Text>

        <Text style={styles.aiText}>
          ARKASHINE recommends climate-support schemes,
          sustainability financing and regenerative agriculture
          opportunities based on AI intelligence.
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

  schemeCard: {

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

    width: 70,

    height: 70,

    borderRadius: 22,

    backgroundColor: "#dcfce7",

    justifyContent: "center",

    alignItems: "center",
  },

  schemeTitle: {

    fontSize: 22,

    fontWeight: "900",

    color: "#052e2e",
  },

  schemeSubtitle: {

    marginTop: 6,

    color: "#047857",
  },

  schemeText: {

    marginTop: 24,

    color: "#475569",

    lineHeight: 24,

    fontSize: 15,
  },

  primaryButton: {

    marginTop: 28,

    backgroundColor: "#16a34a",

    borderRadius: 22,

    paddingVertical: 18,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",
  },

  primaryText: {

    color: "#fff",

    fontWeight: "900",

    marginLeft: 10,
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