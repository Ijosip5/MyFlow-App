import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts, Poppins_600SemiBold, Poppins_400Regular } from '@expo-google-fonts/poppins';
import { theme } from './src/styles/theme';
import GlassCard from './src/components/GlassCard';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const currentTheme = isDarkMode ? theme.dark : theme.light;

  // Load Font Poppins
  let [fontsLoaded] = useFonts({
    Poppins_600SemiBold,
    Poppins_400Regular,
  });

  if (!fontsLoaded) return null;

  return (
    <LinearGradient colors={currentTheme.background} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        
        {/* Tombol Toggle Tema */}
        <TouchableOpacity 
          style={styles.themeToggle} 
          onPress={() => setIsDarkMode(!isDarkMode)}
        >
          <Text style={[styles.textSmall, { color: currentTheme.text }]}>
            {isDarkMode ? '🌙 Mode Gelap' : '☀️ Mode Terang'}
          </Text>
        </TouchableOpacity>

        <GlassCard mode={isDarkMode ? 'dark' : 'light'}>
          <Text style={[styles.title, { color: currentTheme.text }]}>My Flow</Text>
          <Text style={[styles.status, { color: currentTheme.text }]}>
            Siap untuk mencatat hari ini?
          </Text>
          
          <TouchableOpacity style={[styles.button, { backgroundColor: currentTheme.accent }]}>
            <Text style={styles.buttonText}>Mulai Haid</Text>
          </TouchableOpacity>
        </GlassCard>

      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  themeToggle: {
    position: 'absolute',
    top: 50,
    right: 20,
    padding: 8,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  title: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 24,
    marginBottom: 5,
  },
  status: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 20,
  },
  button: {
    paddingVertical: 12,
    borderRadius: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 16,
  },
  textSmall: { fontSize: 12, fontFamily: 'Poppins_400Regular' }
});
