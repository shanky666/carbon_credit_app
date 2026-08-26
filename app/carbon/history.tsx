import React, { useEffect, useState } from "react";
import {ActivityIndicator, ScrollView, StyleSheet, Text, View, useWindowDimensions} from "react-native";
import { getCarbonHistory } from "../../services/api";

export default function HistoryScreen() {
  const { width } = useWindowDimensions();
  const isLarge = width > 768;
  const styles = getStyles(isLarge);

  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getCarbonHistory();
        setHistory(Array.isArray(data) ? data : []);
      } catch {
        setHistory([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Carbon History</Text>
        <Text style={styles.subtitle}>Review your historical carbon reports and trends.</Text>
      </View>

      {loading ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#16a34a" />
          <Text style={styles.loadingText}>Loading history...</Text>
        </View>
      ) : (
        history.map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.cardTitle}>{item.crop_type || "Crop"}</Text>
            <Text style={styles.cardText}>Carbon Credits: {item.carbon_credits ?? 0}</Text>
            <Text style={styles.cardText}>ESG Score: {item.esg_score ?? 0}</Text>
            <Text style={styles.cardText}>Verification: {item.verification_status || "N/A"}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const getStyles = (isLarge: boolean) => StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4fff7" },
  header: { padding: isLarge ? 30 : 24, paddingTop: 32 },
  title: { fontSize: isLarge ? 35 : 32, fontWeight: "900", color: "#063b3b", marginBottom: 8 },
  subtitle: { color: "#475569", fontSize: isLarge ? 19 : 16, lineHeight: 24 },
  loading: { padding: isLarge ? 30 : 24, alignItems: "center" },
  loadingText: { marginTop: 12, color: "#475569" },
  card: { backgroundColor: "#ffffff", borderRadius: 24, padding: isLarge ? 26 : 20, marginHorizontal: 24, marginBottom: 16, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 16, elevation: 5 },
  cardTitle: { fontSize: isLarge ? 23 : 20, fontWeight: "800", color: "#064e3b", marginBottom: 6 },
  cardText: { color: "#475569", fontSize: isLarge ? 18 : 15, lineHeight: 22 },
});
