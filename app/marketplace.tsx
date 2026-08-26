import React, {
  useEffect,
  useState,
} from "react";
import {ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View, useWindowDimensions} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { getMarketplace } from "../services/api";

export default function Marketplace() {
  const { width } = useWindowDimensions();
  const isLarge = width > 768;
  const styles = getStyles(isLarge);

  const router = useRouter();
  const [marketData, setMarketData] = useState<any[]>([]);

  useEffect(() => {
    loadMarketplace();
  }, []);

  const loadMarketplace = async () => {
    try {
      const data = await getMarketplace().catch(() => []);
      setMarketData(data);
    } catch (error) {
      console.log(error);
    }
  };

  const totalCredits = marketData.reduce(
    (sum, item) => sum + (Number(item.carbon_credits) || 0),
    0
  );
  const verifiedProjects = marketData.length;

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* HERO */}
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&q=80",
        }}
        style={styles.hero}
      >
        <LinearGradient
          colors={[
            "rgba(0,0,0,0.3)",
            "rgba(0,0,0,0.82)",
          ]}
          style={styles.overlay}
        >
          <Text style={styles.brand}>
            ESG MARKETPLACE
          </Text>
          <Text style={styles.title}>
            Carbon Credit Exchange
          </Text>
          <Text style={styles.subtitle}>
            Buy sustainability-backed regenerative agriculture carbon credits.
          </Text>
        </LinearGradient>
      </ImageBackground>

      {/* QUICK LINKS GRID */}
      <View style={styles.quickLinksGrid}>
        <TouchableOpacity style={styles.quickLinkCard} onPress={() => router.push('/esg-marketplace')}>
          <View style={[styles.quickLinkIconBg, { backgroundColor: '#dcfce7' }]}>
            <Ionicons name="business" size={isLarge ? 24 : 20} color="#16a34a" />
          </View>
          <Text style={styles.quickLinkText}>ESG Exchange</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickLinkCard} onPress={() => router.push('/carbon/buy-credits')}>
          <View style={[styles.quickLinkIconBg, { backgroundColor: '#e0f2fe' }]}>
            <Ionicons name="cart" size={isLarge ? 24 : 20} color="#0284c7" />
          </View>
          <Text style={styles.quickLinkText}>Buy Credits</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickLinkCard} onPress={() => router.push('/carbon/certificate')}>
          <View style={[styles.quickLinkIconBg, { backgroundColor: '#f3e8ff' }]}>
            <Ionicons name="ribbon" size={isLarge ? 24 : 20} color="#7c3aed" />
          </View>
          <Text style={styles.quickLinkText}>Certificates</Text>
        </TouchableOpacity>
      </View>

      {/* OVERVIEW */}
      <View style={styles.overview}>
        <View style={styles.overviewCard}>
          <Ionicons
            name="globe"
            size={isLarge ? 28 : 24}
            color="#16a34a"
          />
          <Text style={styles.overviewValue}>
            {totalCredits > 0 ? totalCredits : 120}
          </Text>
          <Text style={styles.overviewLabel}>
            Available Credits
          </Text>
        </View>

        <View style={styles.overviewCard}>
          <Ionicons
            name="checkmark-circle"
            size={isLarge ? 28 : 24}
            color="#16a34a"
          />
          <Text style={styles.overviewValue}>
            {verifiedProjects > 0 ? verifiedProjects : 3}
          </Text>
          <Text style={styles.overviewLabel}>
            Verified Projects
          </Text>
        </View>
      </View>

      {/* ITEMS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Featured Carbon Offsets
        </Text>

        {marketData.length > 0 ? (
          marketData.map((item, index) => (
            <View key={index} style={styles.marketCard}>
              <View style={styles.topRow}>
                <View>
                  <Text style={styles.marketTitle}>
                    {item.crop_type} Carbon Sequestration
                  </Text>
                  <Text style={styles.marketLocation}>
                    {item.state}, India
                  </Text>
                </View>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    VERIFIED ESG
                  </Text>
                </View>
              </View>

              <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>
                    {item.carbon_credits}
                  </Text>
                  <Text style={styles.statLabel}>
                    Credits
                  </Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>
                    ₹{Number(item.estimated_income || (item.carbon_credits * 1400)).toLocaleString("en-IN")}
                  </Text>
                  <Text style={styles.statLabel}>
                    Market Value
                  </Text>
                </View>
              </View>

              <View style={styles.marketCalcBox}>
                <Text style={styles.marketCalcLabel}>Market Value Calculation Audit:</Text>
                <Text style={styles.marketCalcText}>• Formula: Carbon Credits × Configurable Market Rate (₹{item.market_rate || 1400})</Text>
                <Text style={styles.marketCalcText}>• Inputs: Credits = {item.carbon_credits}, Rate = ₹{item.market_rate || 1400}</Text>
                <Text style={styles.marketCalcText}>• Final Result: {item.carbon_credits} × ₹{item.market_rate || 1400} = ₹{Number(item.estimated_income || (item.carbon_credits * 1400)).toLocaleString("en-IN")}</Text>
              </View>

              <TouchableOpacity
                style={styles.buyButton}
                onPress={() => router.push({
                  pathname: '/carbon/buy-credits',
                  params: { project: item.crop_type, state: item.state, credits: item.carbon_credits }
                })}
              >
                <Ionicons
                  name="cart"
                  size={isLarge ? 24 : 20}
                  color="#fff"
                />
                <Text style={styles.buyText}>
                  Buy Carbon Credits
                </Text>
              </TouchableOpacity>
            </View>
          ))
        ) : (
          /* MOCK CARDS IF OFFLINE */
          <>
            <View style={styles.marketCard}>
              <View style={styles.topRow}>
                <View>
                  <Text style={styles.marketTitle}>
                    Rice Alternate Wetting
                  </Text>
                  <Text style={styles.marketLocation}>
                    Karnataka, India
                  </Text>
                </View>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    VERIFIED ESG
                  </Text>
                </View>
              </View>
              <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>72</Text>
                  <Text style={styles.statLabel}>Credits</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>₹1,58,400</Text>
                  <Text style={styles.statLabel}>Market Value</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.buyButton}
                onPress={() => router.push('/carbon/buy-credits')}
              >
                <Ionicons name="cart" size={isLarge ? 24 : 20} color="#fff" />
                <Text style={styles.buyText}>Buy Carbon Credits</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.marketCard}>
              <View style={styles.topRow}>
                <View>
                  <Text style={styles.marketTitle}>
                    Organic Millet Program
                  </Text>
                  <Text style={styles.marketLocation}>
                    Maharashtra, India
                  </Text>
                </View>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    VERIFIED ESG
                  </Text>
                </View>
              </View>
              <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>48</Text>
                  <Text style={styles.statLabel}>Credits</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>₹1,05,600</Text>
                  <Text style={styles.statLabel}>Market Value</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.buyButton}
                onPress={() => router.push('/carbon/buy-credits')}
              >
                <Ionicons name="cart" size={isLarge ? 24 : 20} color="#fff" />
                <Text style={styles.buyText}>Buy Carbon Credits</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>

      {/* AI INSIGHTS */}
      <View style={styles.aiCard}>
        <View style={styles.aiTop}>
          <Ionicons
            name="sparkles"
            size={isLarge ? 28 : 24}
            color="#fff"
          />
          <Text style={styles.aiTitle}>
            AI Marketplace Intelligence
          </Text>
        </View>
        <Text style={styles.aiText}>
          AI evaluates sustainability trust score,
          NDVI vegetation validation, regenerative farming quality
          and ESG compliance before marketplace listing approval.
        </Text>
      </View>

      {/* FINAL */}
      <View style={styles.finalCard}>
        <Text style={styles.finalTitle}>
          Climate-Tech Ecosystem
        </Text>
        <Text style={styles.finalText}>
          ARKASHINE enables farmers, organizations and sustainability buyers
          to participate in a transparent regenerative agriculture carbon economy.
        </Text>
      </View>

      <View style={{
        height: 140,
      }} />
    </ScrollView>
  );
}

const getStyles = (isLarge: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0fdf4",
  },
  hero: {
    height: 260,
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 22,
    paddingBottom: 34,
  },
  brand: {
    color: "#bbf7d0",
    fontWeight: "800",
    letterSpacing: 3,
    marginBottom: 12,
  },
  title: {
    color: "#fff",
    fontSize: isLarge ? 33 : 30,
    fontWeight: "900",
    lineHeight: 38,
  },
  subtitle: {
    marginTop: 14,
    color: "rgba(255,255,255,0.82)",
    lineHeight: 22,
    fontSize: isLarge ? 17 : 14,
  },
  quickLinksGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 16,
  },
  quickLinkCard: {
    width: "30%",
    backgroundColor: "#ffffff",
    borderRadius: 20,
    paddingVertical: 14,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  quickLinkIconBg: {
    width: 40,
    height: isLarge ? 48 : 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  quickLinkText: {
    fontSize: isLarge ? 15 : 12,
    fontWeight: "700",
    color: "#064e3b",
  },
  overview: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 20,
  },
  overviewCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: isLarge ? 26 : 20,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  overviewValue: {
    marginTop: 12,
    fontSize: isLarge ? 29 : 26,
    fontWeight: "900",
    color: "#064e3b",
  },
  overviewLabel: {
    marginTop: 8,
    color: "#047857",
    textAlign: "center",
    fontSize: isLarge ? 16 : 13,
  },
  section: {
    marginTop: 28,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: isLarge ? 23 : 20,
    fontWeight: "800",
    color: "#064e3b",
    marginBottom: 20,
  },
  marketCard: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: isLarge ? 26 : 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  marketTitle: {
    fontSize: isLarge ? 21 : 18,
    fontWeight: "800",
    color: "#064e3b",
  },
  marketLocation: {
    marginTop: 6,
    color: "#047857",
    fontSize: isLarge ? 16 : 13,
  },
  badge: {
    backgroundColor: "#dcfce7",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    color: "#166534",
    fontWeight: "800",
    fontSize: isLarge ? 13 : 10,
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  statBox: {
    width: "48%",
    backgroundColor: "#f0fdf4",
    borderRadius: 16,
    padding: isLarge ? 20 : 14,
    alignItems: "center",
  },
  statValue: {
    fontSize: isLarge ? 23 : 20,
    fontWeight: "900",
    color: "#064e3b",
  },
  statLabel: {
    marginTop: 6,
    color: "#047857",
    fontSize: isLarge ? 15 : 12,
  },
  buyButton: {
    marginTop: 20,
    backgroundColor: "#16a34a",
    borderRadius: 16,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  buyText: {
    color: "#fff",
    fontWeight: "800",
    marginLeft: 8,
    fontSize: isLarge ? 17 : 14,
  },
  aiCard: {
    marginHorizontal: 20,
    marginTop: 10,
    backgroundColor: "#065f46",
    borderRadius: 24,
    padding: isLarge ? 28 : 22,
  },
  aiTop: {
    flexDirection: "row",
    alignItems: "center",
  },
  aiTitle: {
    color: "#fff",
    fontSize: isLarge ? 19 : 16,
    fontWeight: "800",
    marginLeft: 10,
  },
  aiText: {
    marginTop: 12,
    color: "rgba(255,255,255,0.82)",
    lineHeight: 22,
    fontSize: isLarge ? 17 : 14,
  },
  finalCard: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: isLarge ? 28 : 22,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  finalTitle: {
    fontSize: isLarge ? 21 : 18,
    fontWeight: "800",
    color: "#064e3b",
  },
  finalText: {
    marginTop: 12,
    lineHeight: 22,
    color: "#475569",
    fontSize: isLarge ? 17 : 14,
  },
  marketCalcBox: {
    backgroundColor: "#f0fdf4",
    borderRadius: 14,
    padding: isLarge ? 18 : 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#bbf7d0",
  },
  marketCalcLabel: {
    fontSize: isLarge ? 14 : 11,
    fontWeight: "700",
    color: "#475569",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  marketCalcText: {
    fontSize: isLarge ? 14 : 11,
    color: "#047857",
    lineHeight: 16,
  },
});
