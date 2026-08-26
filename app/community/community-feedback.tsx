import React, {
  useState,
} from "react";

import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  LinearGradient,
} from "expo-linear-gradient";

export default function CommunityFeedback() {

  const [feedback, setFeedback] =
    useState("");

  const [feedbacks, setFeedbacks] =
    useState<any[]>([

      {
        id: 1,

        text:
          "Great sustainability platform for regenerative agriculture.",
      },

      {
        id: 2,

        text:
          "Carbon marketplace and AI analysis are very useful.",
      },
    ]);

  const submitFeedback = () => {

    if (!feedback.trim()) return;

    const newFeedback = {

      id: Date.now(),

      text: feedback,
    };

    setFeedbacks([
      newFeedback,
      ...feedbacks,
    ]);

    setFeedback("");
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
          COMMUNITY TRUST
        </Text>

        <Text style={styles.title}>
          Sustainability Feedback
        </Text>

        <Text style={styles.subtitle}>
          Explore regenerative agriculture experiences and climate-tech trust reviews.
        </Text>

      </LinearGradient>

      {/* INPUT */}

      <View style={styles.card}>

        <Text style={styles.label}>
          Share Your Feedback
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Write your sustainability feedback..."
          placeholderTextColor="#94a3b8"
          multiline
          value={feedback}
          onChangeText={setFeedback}
        />

        {/* BUTTON */}

        <TouchableOpacity
          style={styles.button}
          onPress={submitFeedback}
        >

          <Ionicons
            name="chatbubble"
            size={22}
            color="#fff"
          />

          <Text style={styles.buttonText}>
            Submit Feedback
          </Text>

        </TouchableOpacity>

      </View>

      {/* FEEDBACK LIST */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Community Reviews
        </Text>

        {

          feedbacks.map(
            (
              item
            ) => (

              <View
                key={item.id}
                style={styles.feedbackCard}
              >

                <View style={styles.feedbackTop}>

                  <Ionicons
                    name="person-circle"
                    size={42}
                    color="#16a34a"
                  />

                  <View style={{
                    marginLeft: 14,
                    flex: 1,
                  }}>

                    <Text style={styles.userName}>
                      Sustainability User
                    </Text>

                    <Text style={styles.userRole}>
                      Regenerative Agriculture Community
                    </Text>

                  </View>

                </View>

                <Text style={styles.feedbackText}>
                  {item.text}
                </Text>

              </View>
            ))
        }

      </View>

      {/* FINAL */}

      <View style={styles.aiCard}>

        <Ionicons
          name="sparkles"
          size={30}
          color="#22c55e"
        />

        <Text style={styles.aiTitle}>
          AI Community Intelligence
        </Text>

        <Text style={styles.aiText}>
          ARKASHINE community feedback systems improve trust,
          ESG transparency and regenerative agriculture ecosystem collaboration.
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

  card: {

    backgroundColor: "#fff",

    marginHorizontal: 20,

    marginTop: 30,

    borderRadius: 30,

    padding: 24,

    elevation: 4,
  },

  label: {

    fontWeight: "800",

    color: "#052e2e",

    marginBottom: 16,

    fontSize: 18,
  },

  input: {

    backgroundColor: "#f0fdf4",

    borderRadius: 20,

    padding: 18,

    minHeight: 120,

    textAlignVertical: "top",

    color: "#052e2e",
  },

  button: {

    marginTop: 24,

    backgroundColor: "#16a34a",

    borderRadius: 20,

    paddingVertical: 18,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",
  },

  buttonText: {

    color: "#fff",

    fontWeight: "900",

    marginLeft: 10,
  },

  section: {

    marginTop: 34,

    paddingHorizontal: 20,
  },

  sectionTitle: {

    fontSize: 26,

    fontWeight: "900",

    color: "#052e2e",

    marginBottom: 24,
  },

  feedbackCard: {

    backgroundColor: "#fff",

    borderRadius: 28,

    padding: 22,

    marginBottom: 20,

    elevation: 4,
  },

  feedbackTop: {

    flexDirection: "row",

    alignItems: "center",
  },

  userName: {

    fontWeight: "900",

    color: "#052e2e",

    fontSize: 16,
  },

  userRole: {

    color: "#047857",

    marginTop: 4,
  },

  feedbackText: {

    marginTop: 20,

    color: "#475569",

    lineHeight: 24,

    fontSize: 15,
  },

  aiCard: {

    backgroundColor: "#065f46",

    marginHorizontal: 20,

    marginTop: 20,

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