import React from "react";
import {
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import Header from "../components/Header";
import BookingCard from "../components/BookingCard";
import COLORS from "../constants/colors";

export default function ConfirmationScreen({ navigation }) {
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Header />

      <View style={styles.content}>
        <BookingCard navigation={navigation} />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:COLORS.background,
  },

  content:{
    padding:20,
  },
});