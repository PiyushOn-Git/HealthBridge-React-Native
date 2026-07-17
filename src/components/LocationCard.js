import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

export default function LocationCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>📍 Office Location</Text>

      <Text style={styles.address}>
        1221 Health Plaza
      </Text>

      <Text style={styles.address}>
        Medical District, NY 10021
      </Text>

      <Image
        source={{
          uri:"https://picsum.photos/500/220"
        }}
        style={styles.map}
      />
    </View>
  );
}

const styles=StyleSheet.create({
card:{marginTop:20,backgroundColor:"#fff",padding:20,borderRadius:20},
title:{fontSize:20,fontWeight:"700"},
address:{marginTop:10,fontSize:16,color:"#666"},
map:{marginTop:20,height:170,borderRadius:18}
});