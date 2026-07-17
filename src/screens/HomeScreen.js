import React from "react";
import { View, StyleSheet, FlatList } from "react-native";
import ResultsHeader from "../components/ResultsHeader";

import Header from "../components/Header";
import FilterChips from "../components/FilterChips";
import DoctorCard from "../components/DoctorCard";

import doctors from "../data/doctors.json";
import COLORS from "../constants/colors";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header />
      <FilterChips />
      <ResultsHeader />

      <FlatList
        data={doctors}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <DoctorCard
            doctor={item}
            onPress={() =>
              navigation.navigate("DoctorDetail", {
                doctor: item,
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  list: {
    paddingTop: 10,
    paddingBottom: 30,
  },
});