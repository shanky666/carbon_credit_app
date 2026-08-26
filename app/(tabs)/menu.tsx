import React from "react";
import {ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert, useWindowDimensions} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function MenuScreen() {
  const { width } = useWindowDimensions();
  const isLarge = width > 768;
  const styles = getStyles(isLarge);

  const router = useRouter();

    const MENU_ITEMS = [
    {
      title: "Recommendations",
      subtitle: "AI crop suggestions and agronomic recommendations.",
      icon: "sparkles",
      color: "#8b5cf6",
      route: "/ai/recommendations",
    },
    {
      title: "Marketplace",
      subtitle: "Explore carbon exchanges and active buyers.",
      icon: "cart",
      color: "#f97316",
      route: "/marketplace",
    },
    {
      title: "Reports",
      subtitle: "Review your detailed sustainability reports and ESG index.",
      icon: "document-text",
      color: "#7c3aed",
      route: "/reports/reports",
    },
    {
      title: "Carbon History",
      subtitle: "Browse historical logs of calculations and credits.",
      icon: "time",
      color: "#06b6d4",
      route: "/carbon/history",
    },
    {
      title: "Weather Intelligence",
      subtitle: "Live localized weather updates and climate advisory.",
      icon: "partly-sunny",
      color: "#f59e0b",
      route: "/weather/weather",
    },
    {
      title: "Satellite Intelligence",
      subtitle: "NDVI vegetation monitoring and soil metrics analysis.",
      icon: "globe",
      color: "#22c55e",
      route: "/maps/satellite-intelligence",
    },
    {
      title: "Carbon Guide",
      subtitle: "Learn carbon economy and offset certification concepts.",
      icon: "book",
      color: "#6366f1",
      route: "/carbon/carbon-guide",
    },
    {
      title: "Community",
      subtitle: "Browse reviews and discuss regenerative agriculture practices.",
      icon: "people",
      color: "#ec4899",
      route: "/community/community-feedback",
    },
    {
      title: "Schemes",
      subtitle: "Discover carbon credit and agriculture support programs.",
      icon: "journal",
      color: "#a21caf",
      route: "/schemes/schemes",
    },
    {
      title: "Profile",
      subtitle: "Manage your user profile and farm registrations.",
      icon: "person",
      color: "#34d399",
      route: "/profile",
    },
    {
      title: "About",
      subtitle: "ARKASHINE platform version and developer credits.",
      icon: "information-circle",
      color: "#3b82f6",
      route: "stub-about",
    },
  ];

  const handlePress = (item: typeof MENU_ITEMS[0]) => {
    if (item.route === "stub-settings") {
      Alert.alert("Settings", "App preferences and settings configurations are managed through your profile.");
    } else if (item.route === "stub-about") {
      Alert.alert("About ARKASHINE", "ARKASHINE Climate Intelligence Platform\nVersion 1.0.0\nDeveloped by Google DeepMind Advanced Agentic Coding Team.");
    } else {
      router.push(item.route as any);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HERO */}
      <LinearGradient colors={["#047857", "#10b981"]} style={styles.hero}>
        <Text style={styles.brand}>ARKASHINE MENU</Text>
        <Text style={styles.title}>More Resources</Text>
        <Text style={styles.subtitle}>
          Explore secondary screens, advanced satellite indices, regional schemes, and ESG analytics.
        </Text>
      </LinearGradient>

      {/* MENU */}
      <View style={styles.section}>
        {MENU_ITEMS.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => handlePress(item)}
          >
            <View style={[styles.iconBox, { backgroundColor: item.color }]}>
              <Ionicons name={item.icon as any} size={isLarge ? 28 : 24} color="#fff" />
            </View>
            <View style={styles.content}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardText}>{item.subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={isLarge ? 24 : 20} color="#94a3b8" />
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const getStyles = (isLarge: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0fdf4",
  },
  hero: {
    paddingTop: 70,
    paddingHorizontal: 22,
    paddingBottom: 40,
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
    color: "rgba(255,255,255,0.82)",
    lineHeight: 24,
    fontSize: isLarge ? 18 : 15,
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: isLarge ? 22 : 16,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  iconBox: {
    width: 48,
    height: isLarge ? 56 : 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
    marginLeft: 16,
  },
  cardTitle: {
    fontSize: isLarge ? 19 : 16,
    fontWeight: "800",
    color: "#052e2e",
  },
  cardText: {
    marginTop: 4,
    color: "#047857",
    lineHeight: 18,
    fontSize: isLarge ? 16 : 13,
  },
});