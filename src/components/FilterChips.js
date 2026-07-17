import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import COLORS from "../constants/colors";

export default function FilterChips() {
  const [selected, setSelected] = useState("network");

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.chip,
          selected === "network" && styles.activeChip,
        ]}
        onPress={() => setSelected("network")}
      >
        <Ionicons
          name="checkmark-circle"
          size={18}
          color={selected === "network" ? "#fff" : COLORS.gray}
        />

        <Text
          style={[
            styles.text,
            selected === "network" && styles.activeText,
          ]}
        >
          In-Network
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.chip,
          selected === "nearest" && styles.activeChip,
        ]}
        onPress={() => setSelected("nearest")}
      >
        <Ionicons
          name="paper-plane-outline"
          size={18}
          color={selected === "nearest" ? "#fff" : COLORS.gray}
        />

        <Text
          style={[
            styles.text,
            selected === "nearest" && styles.activeText,
          ]}
        >
          Nearest to Me
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingBottom: 18,
    backgroundColor: "#FCF8FF",
  },

  chip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#DDD",
    marginRight: 12,
  },

  activeChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  text: {
    marginLeft: 8,
    color: COLORS.black,
    fontWeight: "600",
  },

  activeText: {
    color: "#fff",
  },
});