import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import COLORS from "../constants/colors";

export default function DoctorCard({ doctor, onPress }) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Image
          source={{ uri: doctor.image }}
          style={styles.image}
        />

        <View style={styles.info}>
          <Text style={styles.name}>{doctor.name}</Text>

          <Text style={styles.specialization}>
            {doctor.specialization}
          </Text>

          <View
            style={[
              styles.badge,
              {
                backgroundColor:
                  doctor.network === "In-Network"
                    ? "#E8F8EC"
                    : "#FFE8E8",
              },
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                {
                  color:
                    doctor.network === "In-Network"
                      ? "#22A447"
                      : "#D43C3C",
                },
              ]}
            >
              {doctor.network}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.middleRow}>
        <View style={styles.row}>
          <Ionicons
            name="star"
            size={16}
            color="#F5B301"
          />
          <Text style={styles.smallText}>
            {doctor.rating}
          </Text>
        </View>

        <View style={styles.divider} /> 
        

        <View style={styles.row}>
          <Ionicons
            name="location-outline"
            size={16}
            color={COLORS.gray}
          />
          <Text style={styles.smallText}>
            {doctor.distance}
          </Text>
        </View>
      </View>

      <View style={styles.slotBox}>
    <Text style={styles.nextSlot}>
        NEXT SLOT
    </Text>

    <Text style={styles.slotText}>
        {doctor.slot}
    </Text>
</View>

      <TouchableOpacity
    style={styles.linkButton}
    onPress={onPress}
>
    <Text style={styles.linkText}>
        View Profile & Book ›
    </Text>
    </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  nextSlot: {
    fontSize: 11,
    color: "#999",
    marginBottom: 5,
    letterSpacing: 1,
  },
  divider: {
    height: 1,
    backgroundColor: "#ECECEC",
    marginTop: 15,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 18,
    elevation: 3,
  },

  topRow: {
    flexDirection: "row",
  },

  image: {
    width: 75,
    height: 75,
    borderRadius: 18,
  },

  info: {
    flex: 1,
    marginLeft: 14,
  },

  name: {
    fontSize: 17,
    fontWeight: "700",
  },

  specialization: {
    color: COLORS.gray,
    marginVertical: 5,
  },

  badge: {
    alignSelf: "flex-start",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },

  middleRow: {
    flexDirection: "row",
    marginTop: 15,
    justifyContent: "space-between",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  smallText: {
    marginLeft: 6,
    color: COLORS.gray,
  },

  slotBox: {
    marginTop: 15,
    backgroundColor: "#F5F7FB",
    padding: 12,
    borderRadius: 12,
  },

  slotText: {
    color: COLORS.black,
    fontWeight: "500",
  },
  linkButton: {
    marginTop: 18,
    alignSelf: "flex-end",
  },
  linkButton: {
    color: COLORS.primary,
    fontWeight: "700",
    fontSize: 15,
  }
});