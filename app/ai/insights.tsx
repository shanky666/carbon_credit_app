import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function InsightsScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.heroContainer}>
        <Image
          source={{ uri: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&q=80" }}
          style={styles.heroImage}
        />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>AI Sustainability Insights</Text>
          <Text style={styles.heroSubtitle}>Explore your farm's latest climate performance and carbon potential.</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Daily Intelligence</Text>
        <Text style={styles.sectionText}>AI insights show how soil health, carbon credits, and ESG performance evolve day by day.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Soil Health Trend</Text>
        <Text style={styles.cardText}>Your soil health has improved by 12% this month, driven by regenerative practices.</Text>
      </View>

      <View style={styles.card}> 
        <Text style={styles.cardTitle}>Carbon Credit Potential</Text>
        <Text style={styles.cardText}>Projected credits are strong when paired with organic inputs and drip irrigation.</Text>
      </View>

      <View style={styles.card}> 
        <Text style={styles.cardTitle}>Climate Risk</Text>
        <Text style={styles.cardText}>Current risk is low, but monitor rainfall and temperature during peak seasons.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4fff7" },
  heroContainer: { height: 260, position: "relative" },
  heroImage: { width: "100%", height: "100%", resizeMode: "cover" },
  heroOverlay: { position: "absolute", left: 0, right: 0, bottom: 0, padding: 24, backgroundColor: "rgba(5,46,46,0.75)" },
  heroTitle: { color: "#ecfdf5", fontSize: 32, fontWeight: "900", marginBottom: 8 },
  heroSubtitle: { color: "#d1fae5", fontSize: 16, lineHeight: 24 },
  section: { padding: 22 },
  sectionTitle: { fontSize: 28, fontWeight: "900", color: "#064e3b", marginBottom: 10 },
  sectionText: { color: "#475569", fontSize: 16, lineHeight: 24 },
  card: { backgroundColor: "#ffffff", borderRadius: 30, padding: 22, marginHorizontal: 22, marginBottom: 16, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 16, elevation: 5 },
  cardTitle: { fontSize: 20, fontWeight: "800", color: "#064e3b", marginBottom: 10 },
  cardText: { color: "#475569", fontSize: 16, lineHeight: 22 },
});
