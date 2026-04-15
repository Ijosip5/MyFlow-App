import React from "react";
import {StyleSheet, View} from "react-native";
import {LinearGradient} from "expo-linear-gradient";
import {theme} from "../styles/theme";

const GlassCard = ({children, themeMode = "light", style}) => {
  const currentTheme = theme[themeMode];

  return (
    <View style={StyleSheet.container}>
        {/*Efek transparan untuk kaca dengan border dan bayangan*/}
        <LinearGradient
            colors={[currentTheme.glassBg, 'rgba(255, 255, 255, 0.05)']}
            style={[
                StyleSheet.glass,
                {borderColor: currentTheme.glassBorder}
            ]} 
        >
            {children}
        </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '90%',
    alignSelf: 'center',
    marginVertical: 20,
  },
  glass: {
    padding: 25,
    borderRadius: 25,
    borderWidth: 1,
    //ada efek shadow dikit
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
}); 

export default GlassCard;
