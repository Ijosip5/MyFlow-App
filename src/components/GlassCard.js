import React from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../styles/theme';

const GlassCard = ({ children, mode = 'light' }) => {
  const currentTheme = theme[mode];

  return (
    <View style={styles.container}>
      {/* 1. Efek Border Luar (Outer Glow/Border) */}
      <View style={[styles.borderWrapper, { borderColor: currentTheme.glassBorder }]}>
        
        {/* 2. Gradasi Isi Kartu */}
        <LinearGradient
          colors={[currentTheme.glassBg, 'rgba(255, 255, 255, 0.05)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.glass}
        >
          {children}
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '90%',
    alignSelf: 'center',
    marginVertical: 20,
    // 3. Shadow yang lebih lembut dan menyebar
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  borderWrapper: {
    borderRadius: 25,
    borderWidth: 1.5, // Border putih tipis agar terlihat seperti tepi kaca
    overflow: 'hidden', // Agar gradasi tidak keluar dari border
  },
  glass: {
    padding: 30,
    borderRadius: 25,
  },
});

export default GlassCard;
