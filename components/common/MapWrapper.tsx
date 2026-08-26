import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface MapWrapperProps {
  ndviVal: number;
  ndviHealth: string;
  soilMoisture: string;
  climateRisk: string;
  weatherSummary: string;
}

export default function MapWrapper({
  ndviVal,
  ndviHealth,
  soilMoisture,
  climateRisk,
  weatherSummary,
}: MapWrapperProps) {
  return (
    <View style={styles.webPreviewCard}>
      <View style={styles.webPreviewHeader}>
        <Ionicons name="planet" size={24} color="#16a34a" style={{ marginRight: 8 }} />
        <Text style={styles.webPreviewTitle}>🛰 Satellite Preview</Text>
      </View>
      <Text style={styles.webPreviewSub}>
        Interactive satellite maps are available on Android and iOS devices.
      </Text>
      
      <View style={styles.divider} />
      
      <Text style={styles.assessmentHeader}>Current Assessment</Text>
      
      <View style={styles.assessmentRow}>
        <Text style={styles.assessmentLabel}>• NDVI Index</Text>
        <Text style={styles.assessmentValue}>{ndviVal.toFixed(2)}</Text>
      </View>
      <View style={styles.assessmentRow}>
        <Text style={styles.assessmentLabel}>• Vegetation Health</Text>
        <Text style={styles.assessmentValue}>{ndviHealth}</Text>
      </View>
      <View style={styles.assessmentRow}>
        <Text style={styles.assessmentLabel}>• Soil Moisture</Text>
        <Text style={styles.assessmentValue}>{soilMoisture}</Text>
      </View>
      <View style={styles.assessmentRow}>
        <Text style={styles.assessmentLabel}>• Climate Risk</Text>
        <Text style={styles.assessmentValue}>{climateRisk}</Text>
      </View>
      <View style={[styles.assessmentRow, { borderBottomWidth: 0 }]}>
        <Text style={styles.assessmentLabel}>• Weather Summary</Text>
        <Text style={styles.assessmentValue}>{weatherSummary}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  webPreviewCard: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 30,
    padding: 24,
    marginBottom: 28,
    borderColor: "#bbf7d0",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 2,
  },
  webPreviewHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  webPreviewTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#063B3B",
  },
  webPreviewSub: {
    fontSize: 13,
    color: "#047857",
    lineHeight: 18,
    marginBottom: 14,
  },
  divider: {
    height: 1,
    backgroundColor: "#f1f5f9",
    marginBottom: 14,
  },
  assessmentHeader: {
    fontSize: 14,
    fontWeight: "800",
    color: "#064e3b",
    marginBottom: 10,
  },
  assessmentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  assessmentLabel: {
    fontSize: 13,
    color: "#047857",
    fontWeight: "600",
  },
  assessmentValue: {
    fontSize: 13,
    color: "#064e3b",
    fontWeight: "800",
  },
});
