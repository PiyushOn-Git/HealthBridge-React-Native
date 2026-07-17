import React from "react";
import { View, Text, StyleSheet } from "react-native";
import COLORS from "../constants/colors";

export default function AppointmentsCard() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Available Appointments</Text>

      <View style={styles.row}>
        <View style={styles.dayCard}>
          <Text style={styles.day}>MON</Text>
          <Text style={styles.date}>OCT 23</Text>

          <Text style={styles.slot}>09:00 AM</Text>
          <Text style={styles.slot}>10:30 AM</Text>
          <Text style={styles.slot}>02:00 PM</Text>
        </View>

        <View style={styles.activeCard}>
          <Text style={styles.day}>TUE</Text>
          <Text style={styles.date}>OCT 24</Text>

          <Text style={styles.activeSlot}>08:30 AM</Text>
          <Text style={styles.slot}>11:00 AM</Text>
          <Text style={styles.slot}>03:30 PM</Text>
        </View>

        <View style={styles.dayCard}>
          <Text style={styles.day}>WED</Text>
          <Text style={styles.date}>OCT 25</Text>

          <Text style={styles.slot}>09:00 AM</Text>
          <Text style={styles.slot}>12:00 PM</Text>
          <Text style={styles.slot}>04:30 PM</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{marginTop:20},
  title:{fontSize:22,fontWeight:"700",marginBottom:15},
  row:{flexDirection:"row",justifyContent:"space-between"},
  dayCard:{backgroundColor:"#fff",padding:15,borderRadius:18,width:"31%",alignItems:"center"},
  activeCard:{backgroundColor:"#fff",padding:15,borderRadius:18,width:"31%",alignItems:"center",borderWidth:2,borderColor:COLORS.primary},
  day:{fontSize:12,color:"#777"},
  date:{fontSize:18,fontWeight:"700",marginVertical:8},
  slot:{backgroundColor:"#F4F1FA",paddingVertical:10,paddingHorizontal:8,borderRadius:10,width:"100%",textAlign:"center",marginTop:8},
  activeSlot:{backgroundColor:COLORS.primary,color:"#fff",paddingVertical:10,paddingHorizontal:8,borderRadius:10,width:"100%",textAlign:"center",marginTop:8}
});