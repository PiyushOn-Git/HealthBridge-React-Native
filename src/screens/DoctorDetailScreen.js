import React from "react";
import DoctorProfileCard from "../components/DoctorProfileCard";
import AppointmentsCard from "../components/AppointmentsCard";
import ContactCard from "../components/ContactCard";
import LocationCard from "../components/LocationCard";
import VerifiedCareCard from "../components/VerifiedCareCard";
import {
  ScrollView,
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
} from "react-native";

import Header from "../components/Header";
import COLORS from "../constants/colors";

export default function DoctorDetailScreen({ route, navigation }) {
  const { doctor } = route.params;

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Header />

      <View style={styles.content}>
        <DoctorProfileCard doctor={doctor} />
        <AppointmentsCard />
        <ContactCard />
        <LocationCard />
        <VerifiedCareCard />
        <TouchableOpacity
  style={{
    backgroundColor: COLORS.primary,
    marginTop: 20,
    marginBottom: 40,
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
  }}
  onPress={() => navigation.navigate("Confirmation")}
>
  <Text
    style={{
      color: "#fff",
      fontSize: 18,
      fontWeight: "700",
    }}
  >
    Book Appointment
  </Text>
</TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    padding: 20,
  },
});