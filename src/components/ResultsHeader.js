import React from "react";
import { View, Text, StyleSheet } from "react-native";
import COLORS from "../constants/colors";

export default function ResultsHeader() {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.count}>148 Results for</Text>
        <Text style={styles.title}>Specialists</Text>
      </View>

      <View style={styles.right}>
        <Text style={styles.sort}>SORTED BY</Text>
        <Text style={styles.relevance}>RELEVANCE</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 22,
    paddingVertical: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    backgroundColor: COLORS.background,
  },

  count: {
    fontSize: 17,
    color: COLORS.black,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.black,
    marginTop: 3,
  },

  right: {
    alignItems: "flex-end",
  },

  sort: {
    fontSize: 11,
    color: "#9A9A9A",
    letterSpacing: 1.2,
  },

  relevance: {
    marginTop: 3,
    fontSize: 13,
    fontWeight: "600",
    color: "#8E8E8E",
  },
});