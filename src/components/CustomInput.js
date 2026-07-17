import React from "react";
import { StyleSheet, TextInput, View } from "react-native";
import COLORS from "../constants/colors";

export default function CustomInput({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
}) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 18,
  },

  input: {
    height: 55,
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    fontSize: 16,
  },
});