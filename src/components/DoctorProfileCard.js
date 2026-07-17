import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
} from "react-native";

import COLORS from "../constants/colors";

export default function DoctorProfileCard({ doctor }) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: doctor.image }}
        style={styles.image}
      />

      <Text style={styles.name}>
        {doctor.name}
      </Text>

      <View style={styles.tags}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>
            Primary Care
          </Text>
        </View>

        <View style={styles.tag}>
          <Text style={styles.tagText}>
            15+ Yrs Exp.
          </Text>
        </View>
      </View>

      <Text style={styles.description}>
        Board-certified internist specializing in
        holistic preventative care and chronic
        disease management. Committed to
        providing patient-centered care.
      </Text>

      <Text style={styles.heading}>
        ACCEPTED INSURANCE
      </Text>

      <View style={styles.insuranceRow}>
        <View style={styles.insuranceChip}>
          <Text>BLUECROSS</Text>
        </View>

        <View style={styles.insuranceChip}>
          <Text>AETNA GOLD</Text>
        </View>

        <View style={styles.insuranceChip}>
          <Text>UNITEDHEALTH</Text>
        </View>

        <View style={styles.insuranceChip}>
          <Text>CIGNA PPO</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    elevation: 3,
  },

  image: {
    width: 110,
    height: 110,
    borderRadius: 18,
    marginBottom: 18,
  },

  name: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.primary,
  },

  tags: {
    flexDirection: "row",
    marginVertical: 14,
  },

  tag: {
    backgroundColor: "#EFE6FF",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 10,
  },

  tagText: {
    color: COLORS.primary,
    fontSize: 12,
  },

  description: {
    color: COLORS.gray,
    lineHeight: 26,
    fontSize: 16,
    marginBottom: 25,
  },

  heading: {
    color: "#888",
    fontSize: 12,
    marginBottom: 12,
    letterSpacing: 1,
  },

  insuranceRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  insuranceChip: {
    backgroundColor: "#E8F8EC",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
});