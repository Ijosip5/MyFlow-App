import {
  Poppins_400Regular,
  Poppins_600SemiBold,
  useFonts,
} from "@expo-google-fonts/poppins";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import { SafeAreaView, StyleSheet, Text, TouchableOpacity } from "react-native";

// Perhatikan path import-nya, kita naik satu level (../) untuk ke src
import GlassCard from "../src/components/GlassCard";
import { theme } from "../src/styles/theme";

export default function HomeScreen() {
  // --- 1. PASTIKAN ADA STATE INI ---
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isTracking, setIsTracking] = useState(false); // <--- Variabel yang dicari TypeScript
  const [history, setHistory] = useState<any[]>([]);

  const currentTheme = isDarkMode ? theme.dark : theme.light;

  const handlePress = async () => { // <--- Fungsi yang dicari TypeScript
    const today = new Date().toLocaleDateString('id-ID');
    let newStatus = !isTracking;
    setIsTracking(newStatus);
  };

  // Load Font Poppins
  let [fontsLoaded] = useFonts({
    Poppins_600SemiBold,
    Poppins_400Regular,
  });

  if (!fontsLoaded) return null;

  return (
    <LinearGradient
      colors={currentTheme.background as any}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Tombol Toggle Tema */}
        <TouchableOpacity
          style={styles.themeToggle}
          onPress={() => setIsDarkMode(!isDarkMode)}
        >
          <Text style={[styles.textSmall, { color: currentTheme.text }]}>
            {isDarkMode ? "🌙 Dark" : "☀️ Light"}
          </Text>
        </TouchableOpacity>

        <GlassCard mode={isDarkMode ? 'dark' : 'light'}>
          <Text style={[styles.title, { color: currentTheme.text }]}>My Flow</Text>
  
          {/* Sub-heading yang lebih estetik dan dinamis */}
          <Text style={[styles.status, { color: currentTheme.text }]}>
            {isTracking 
              ? "Semoga harimu tetap nyaman, ya! ✨" 
              : "Pantau siklusmu dengan tenang hari ini."
            }
          </Text>
  
          <TouchableOpacity 
            style={[styles.button, { backgroundColor: isTracking ? '#ff7675' : currentTheme.accent }]}
            onPress={handlePress}
          >
            <Text style={styles.buttonText}>
              {isTracking ? "Haid Selesai" : "Mulai Haid"}
            </Text>
          </TouchableOpacity>
</GlassCard>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: {
    flex: 1,
    width: "100%", // Tambahkan ini
    alignItems: "center",
    justifyContent: "center",
  },
  themeToggle: {
    position: "absolute",
    top: 60,
    right: 20,
    padding: 8,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  title: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 28,
    marginBottom: 5,
  },
  status: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 25,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    color: "white",
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
  },
  textSmall: { fontSize: 12, fontFamily: "Poppins_400Regular" },
  glassCard: { marginHorizontal: 20, alignItems: "center" },
});
