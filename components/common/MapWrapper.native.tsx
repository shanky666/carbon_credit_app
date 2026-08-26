import React from "react";
import { StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";

interface MapWrapperProps {
  ndviVal: number;
  ndviHealth: string;
  soilMoisture: string;
  climateRisk: string;
  weatherSummary: string;
}

export default function MapWrapper({}: MapWrapperProps) {
  return (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: 12.9716,
        longitude: 77.5946,
        latitudeDelta: 0.5,
        longitudeDelta: 0.5,
      }}
    >
      <Marker
        coordinate={{
          latitude: 12.9716,
          longitude: 77.5946,
        }}
        title="Farm Zone"
        description="Carbon Impact Region"
      />
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    width: "100%",
    height: 260,
    borderRadius: 30,
    marginBottom: 28,
  },
});
