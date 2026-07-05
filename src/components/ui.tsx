import React from 'react';
import { View, Text, Image, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients, radius } from '../theme';

export function Avatar({
  uri,
  size = 44,
  ring = true,
  ringColors = gradients.pink,
}: {
  uri: string;
  size?: number;
  ring?: boolean;
  ringColors?: readonly [string, string, ...string[]];
}) {
  const border = ring ? 2.5 : 0;
  const inner = size - border * 2 - (ring ? 3 : 0);
  if (!ring) {
    return <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.surface2 }} />;
  }
  return (
    <LinearGradient colors={ringColors} style={{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: inner + 3, height: inner + 3, borderRadius: (inner + 3) / 2, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <Image source={{ uri }} style={{ width: inner, height: inner, borderRadius: inner / 2, backgroundColor: colors.surface2 }} />
      </View>
    </LinearGradient>
  );
}

export function CoinPill({ amount, icon = '🪙', style }: { amount: number | string; icon?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.coinPill, style]}>
      <Text style={{ fontSize: 12 }}>{icon}</Text>
      <Text style={styles.coinText}>{typeof amount === 'number' ? amount.toLocaleString('tr-TR') : amount}</Text>
    </View>
  );
}

export function Tag({ label, color }: { label: string; color: string }) {
  return (
    <View style={[styles.tag, { backgroundColor: color }]}>
      <Text style={styles.tagText}>{label}</Text>
    </View>
  );
}

export function LevelBadge({ level }: { level: number }) {
  return (
    <LinearGradient colors={gradients.gold} style={styles.level}>
      <Text style={styles.levelText}>Lv.{level}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  coinPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.35)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    gap: 4,
  },
  coinText: { color: colors.gold, fontWeight: '700', fontSize: 12 },
  tag: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: radius.sm },
  tagText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  level: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: radius.pill },
  levelText: { color: '#5A2B00', fontSize: 10, fontWeight: '800' },
});
