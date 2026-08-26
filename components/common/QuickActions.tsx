import React from "react";

import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";

export default function QuickActions() {

  return (

    <View style={styles.container}>

      <Text style={styles.heading}>
        Quick Actions
      </Text>

      <View style={styles.grid}>

        {/* ANALYZE */}

        <TouchableOpacity
          style={styles.card}
          onPress={() =>
            router.push("/carbon-calculator")
          }
        >

          <Text style={styles.icon}>
            🌱
          </Text>

          <Text style={styles.title}>
            Analyze
          </Text>

        </TouchableOpacity>

        {/* CREDITS */}

        <TouchableOpacity
          style={styles.card}
          onPress={() =>
            router.push("/buy-credits")
          }
        >

          <Text style={styles.icon}>
            💰
          </Text>

          <Text style={styles.title}>
            Credits
          </Text>

        </TouchableOpacity>

        {/* SATELLITE */}

        <TouchableOpacity
          style={styles.card}
          onPress={() =>
            router.push(
              "/satellite-intelligence"
            )
          }
        >

          <Text style={styles.icon}>
            🛰️
          </Text>

          <Text style={styles.title}>
            Satellite
          </Text>

        </TouchableOpacity>

        {/* ANALYTICS */}

        <TouchableOpacity
          style={styles.card}
          onPress={() =>
            router.push("/analytics")
          }
        >

          <Text style={styles.icon}>
            📊
          </Text>

          <Text style={styles.title}>
            Analytics
          </Text>

        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {

    marginTop: 20,

    paddingHorizontal: 20,
  },

  heading: {

    fontSize: 34,

    fontWeight: "800",

    color: "#083B3B",

    marginBottom: 22,
  },

  grid: {

    flexDirection: "row",

    justifyContent: "space-between",
  },

  card: {

    width: 78,

    height: 92,

    backgroundColor: "#F8F6F7",

    borderRadius: 24,

    justifyContent: "center",

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.08,

    shadowRadius: 10,

    elevation: 3,
  },

  icon: {

    fontSize: 30,

    marginBottom: 8,
  },

  title: {

    fontSize: 14,

    fontWeight: "700",

    color: "#083B3B",
  },
});