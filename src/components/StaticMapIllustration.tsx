import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius } from '../constants/theme';

export const StaticMapIllustration: React.FC = () => {
  return (
    <View
      style={styles.mapContainer}
      accessible={true}
      accessibilityRole="image"
      accessibilityLabel="Ilustração local de mapa estilizado com pino de localização no centro. Sem GPS ou serviço cartográfico real."
    >
      {/* Vias / Linhas estilizadas simulando uma malha urbana suave */}
      {/* Vias Horizontais / Curvas */}
      <View style={[styles.road, styles.roadH1]} />
      <View style={[styles.road, styles.roadH2]} />
      <View style={[styles.road, styles.roadH3]} />

      {/* Vias Verticais / Curvas */}
      <View style={[styles.road, styles.roadV1]} />
      <View style={[styles.road, styles.roadV2]} />
      <View style={[styles.road, styles.roadV3]} />

      {/* Sombra suave sob o marcador */}
      <View style={styles.pinShadow} />

      {/* Marcador de localização vermelho */}
      <View style={styles.pinContainer}>
        <Ionicons name="location" size={38} color={colors.mapPin} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mapContainer: {
    width: '100%',
    height: 180,
    backgroundColor: colors.mapBackground,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#D4E0D2',
    marginVertical: 12,
  },
  road: {
    position: 'absolute',
    backgroundColor: colors.mapRoad,
    opacity: 0.85,
    borderRadius: 8,
  },
  roadH1: {
    top: 36,
    left: -20,
    right: -20,
    height: 14,
    transform: [{ rotate: '-4deg' }],
  },
  roadH2: {
    top: 90,
    left: -20,
    right: -20,
    height: 16,
    transform: [{ rotate: '2deg' }],
  },
  roadH3: {
    top: 144,
    left: -20,
    right: -20,
    height: 14,
    transform: [{ rotate: '-2deg' }],
  },
  roadV1: {
    left: 45,
    top: -20,
    bottom: -20,
    width: 14,
    transform: [{ rotate: '4deg' }],
  },
  roadV2: {
    left: 130,
    top: -20,
    bottom: -20,
    width: 16,
    transform: [{ rotate: '-3deg' }],
  },
  roadV3: {
    right: 55,
    top: -20,
    bottom: -20,
    width: 14,
    transform: [{ rotate: '5deg' }],
  },
  pinShadow: {
    position: 'absolute',
    bottom: 68,
    width: 16,
    height: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  pinContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ translateY: -10 }],
  },
});
