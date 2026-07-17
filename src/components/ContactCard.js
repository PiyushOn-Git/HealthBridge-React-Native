import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import COLORS from "../constants/colors";

export default function ContactCard() {
  return (
    <View style={styles.card}>
      <View style={styles.icon}>
        <Ionicons name="call" size={26} color={COLORS.primary} />
      </View>

      <View style={{flex:1}}>
        <Text style={styles.heading}>Prefer to book over the phone?</Text>

        <Text style={styles.number}>
          Call Dr. Rao's Front Desk
        </Text>

        <Text style={styles.number}>
          +1 (555) 123-4567
        </Text>

        <Text style={styles.time}>
          Mon–Fri, 8:00 AM – 5:00 PM
        </Text>
      </View>
    </View>
  );
}

const styles=StyleSheet.create({
card:{marginTop:20,backgroundColor:"#F3EEFF",borderRadius:20,padding:20,flexDirection:"row"},
icon:{width:55,height:55,borderRadius:28,backgroundColor:"#E8DBFF",justifyContent:"center",alignItems:"center",marginRight:15},
heading:{fontSize:18,fontWeight:"600"},
number:{fontSize:16,color:"#666",marginTop:6},
time:{marginTop:10,color:"#999"}
});