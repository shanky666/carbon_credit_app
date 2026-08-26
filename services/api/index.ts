import { Platform } from 'react-native';

export const BASE_URL = Platform.select({
  ios: 'http://localhost:8000',
  android: 'http://10.0.2.2:8000',
  default: 'http://localhost:8000',
}) as string;

export function buildPdfReportUrl(report: any) {
  const params = new URLSearchParams();
  
  // Serialize every parameter from report payload object
  Object.keys(report).forEach((key) => {
    if (report[key] !== undefined && report[key] !== null) {
      if (Array.isArray(report[key])) {
        params.append(key, report[key].join("|"));
      } else {
        params.append(key, String(report[key]));
      }
    }
  });

  // Keep compatibility fallbacks
  if (!params.has("farmer_name")) params.append("farmer_name", "Arkashine Climate Partner");
  if (!params.has("crop_type")) params.append("crop_type", "Crop");
  if (!params.has("state")) params.append("state", "Unknown");

  return `${BASE_URL}/pdf-report/?${params.toString()}`;
}

// ==============================
// ANALYSIS
// ==============================
export async function analyzeFarm(data: any) {
  const response = await fetch(`${BASE_URL}/recommendations/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return response.json();
}

// ==============================
// MARKETPLACE
// ==============================
export async function getMarketplace() {
  const response = await fetch(`${BASE_URL}/marketplace/`);
  return response.json();
}

// ==============================
// ANALYTICS HISTORY
// ==============================
export async function getAnalyticsHistory() {
  const response = await fetch(`${BASE_URL}/analytics-history/`);
  return response.json();
}

// ==============================
// CARBON HISTORY
// ==============================
export async function getCarbonHistory() {
  const response = await fetch(`${BASE_URL}/carbon-history/`);
  return response.json();
}

// ==============================
// ANALYTICS SUMMARY
// ==============================
export async function getAnalyticsSummary() {
  const response = await fetch(`${BASE_URL}/analytics-summary/`);
  return response.json();
}

// ==============================
// LIVE WEATHER
// ==============================
export async function getWeather(city = "Bangalore", lat?: number, lon?: number) {
  let url = `${BASE_URL}/live-weather/${encodeURIComponent(city)}`;
  if (lat !== undefined && lon !== undefined) {
    url += `?lat=${lat}&lon=${lon}`;
  }
  const response = await fetch(url);
  return response.json();
}

// ==============================
// CARBON ESTIMATOR & ASSESSMENT
// ==============================
export async function calculateCarbon(data: any) {
  const response = await fetch(`${BASE_URL}/carbon/calculate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return response.json();
}

// ==============================
// MACHINE LEARNING PREDICTION
// ==============================
export async function predictCarbonML(data: any) {
  const response = await fetch(`${BASE_URL}/api/ml/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return response.json();
}
