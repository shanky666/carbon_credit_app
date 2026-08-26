import React, {
  useEffect,

  useState,
} from "react";

import {ActivityIndicator,

  ScrollView,
  StyleSheet,
  Text,
  View, useWindowDimensions} from "react-native";

import * as Location from "expo-location";

import {
  BASE_URL,
} from "../../services/api";

export default function WeatherScreen() {
  const { width } = useWindowDimensions();
  const isLarge = width > 768;
  const styles = getStyles(isLarge);


  const [

    weather,

    setWeather,

  ] = useState<any>(null);

  const [

    city,

    setCity,

  ] = useState("Bangalore");

  const [

    loading,

    setLoading,

  ] = useState(true);

  useEffect(() => {

    getLocation();

  }, []);

  const getLocation =
    async () => {

    try {

      let {

        status,

      } = await Location
        .requestForegroundPermissionsAsync();

      if (
        status !== "granted"
      ) {

        setLoading(false);

        return;
      }

      const location =
        await Location
          .getCurrentPositionAsync(
            {}
          );

      const reverse =
        await Location
          .reverseGeocodeAsync({

            latitude:
              location.coords.latitude,

            longitude:
              location.coords.longitude,
          });

      const detectedCity =
        reverse[0]?.city ||
        "Bangalore";

      setCity(detectedCity);

      fetchWeather(
        detectedCity
      );

    } catch (error) {

      console.log(error);

      setLoading(false);
    }
  };

  const fetchWeather =
    async (
      selectedCity: string
    ) => {

    try {

      const response =
        await fetch(

`${BASE_URL}/live-weather/${selectedCity}`

        );

      const data =
        await response.json();

      setWeather(data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  if (loading) {

    return (

      <View style={styles.loader}>

        <ActivityIndicator
          size="large"
          color="#16A34A"
        />

      </View>
    );
  }

  return (

    <ScrollView
      style={styles.container}
    >

      <Text style={styles.heading}>
        Live Weather 🌤️
      </Text>

      <View style={styles.card}>

        <Text style={styles.city}>
          {city}
        </Text>

        <Text style={styles.temp}>
          {weather?.temperature}°C
        </Text>

        <Text style={styles.weather}>
          {weather?.weather}
        </Text>

        <Text style={styles.description}>
          {weather?.description}
        </Text>

      </View>

      <View style={styles.infoCard}>

        <Text style={styles.label}>
          Humidity
        </Text>

        <Text style={styles.value}>
          {weather?.humidity}%
        </Text>

      </View>

      <View style={styles.infoCard}>

        <Text style={styles.label}>
          Wind Speed
        </Text>

        <Text style={styles.value}>
          {weather?.wind_speed}
        </Text>

      </View>

      <View style={styles.aiCard}>

        <Text style={styles.aiTitle}>
          AI Climate Insight 🌱
        </Text>

        <Text style={styles.aiText}>

          Real-time climate conditions
          analyzed successfully for
          sustainable agricultural
          planning and carbon
          optimization.

        </Text>

      </View>

      <View style={{ height: 120 }} />

    </ScrollView>
  );
}

const getStyles = (isLarge: boolean) => StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#F3F7F4",

    paddingTop: 70,

    paddingHorizontal: 20,
  },

  loader: {

    flex: 1,

    justifyContent: "center",

    alignItems: "center",
  },

  heading: {

    fontSize: isLarge ? 37 : 34,

    fontWeight: "900",

    color: "#063B3B",

    marginBottom: 28,
  },

  card: {

    backgroundColor: "#063B3B",

    borderRadius: 30,

    padding: 30,

    alignItems: "center",

    marginBottom: 24,
  },

  city: {

    color: "#D1FAE5",

    fontSize: isLarge ? 27 : 24,

    fontWeight: "700",
  },

  temp: {

    color: "#ffffff",

    fontSize: isLarge ? 71 : 68,

    fontWeight: "900",

    marginVertical: 10,
  },

  weather: {

    color: "#A3E635",

    fontSize: isLarge ? 31 : 28,

    fontWeight: "800",
  },

  description: {

    color: "#D1FAE5",

    marginTop: 12,

    fontSize: isLarge ? 19 : 16,
  },

  infoCard: {

    backgroundColor: "#ffffff",

    borderRadius: 24,

    padding: isLarge ? 28 : 22,

    marginBottom: 18,

    flexDirection: "row",

    justifyContent: "space-between",
  },

  label: {

    fontSize: isLarge ? 21 : 18,

    fontWeight: "700",

    color: "#6B7280",
  },

  value: {

    fontSize: isLarge ? 21 : 18,

    fontWeight: "900",

    color: "#16A34A",
  },

  aiCard: {

    backgroundColor: "#ffffff",

    borderRadius: 28,

    padding: isLarge ? 34 : 28,

    marginTop: 12,
  },

  aiTitle: {

    fontSize: isLarge ? 27 : 24,

    fontWeight: "800",

    color: "#063B3B",

    marginBottom: 14,
  },

  aiText: {

    fontSize: isLarge ? 20 : 17,

    lineHeight: 30,

    color: "#374151",
  },
});