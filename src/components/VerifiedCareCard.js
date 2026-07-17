import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function VerifiedCareCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Verified Care</Text>

      <Text style={styles.item}>⭐ 4.9 / 5 Rating</Text>

      <Text style={styles.item}>👍 98% Recommend</Text>

      <Text style={styles.item}>🕒 Avg Wait 8 mins</Text>
    </View>
  );
}

const styles=StyleSheet.create({
card:{marginTop:20,backgroundColor:"#fff",padding:20,borderRadius:20,marginBottom:40},
title:{fontSize:20,fontWeight:"700",marginBottom:15},
item:{fontSize:16,marginTop:8,color:"#555"}
});