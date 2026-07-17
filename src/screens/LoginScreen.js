import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import COLORS from "../constants/colors";
import users from "../data/users.json";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const user = users.find(
      (item) =>
        item.email === email.trim() &&
        item.password === password.trim()
    );

    if (user) {
      navigation.replace("Home");
    } else {
      Alert.alert("Login Failed", "Invalid email or password");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.content}>
        <Text style={styles.logo}>🩺</Text>

        <Text style={styles.title}>HealthBridge</Text>

        <Text style={styles.subtitle}>
          Welcome back! Sign in to continue.
        </Text>

        <CustomInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />

        <CustomInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.forgot}>
          <Text style={styles.forgotText}>
            Forgot Password?
          </Text>
        </TouchableOpacity>

        <CustomButton
          title="Login"
          onPress={handleLogin}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  content: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    padding: 25,
    elevation: 6,
  },

  logo: {
    fontSize: 48,
    textAlign: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.black,
    textAlign: "center",
    marginTop: 10,
  },

  subtitle: {
    textAlign: "center",
    color: COLORS.gray,
    marginBottom: 30,
    marginTop: 8,
    fontSize: 15,
  },

  forgot: {
    alignSelf: "flex-end",
    marginBottom: 10,
  },

  forgotText: {
    color: COLORS.primary,
    fontWeight: "600",
  },
});