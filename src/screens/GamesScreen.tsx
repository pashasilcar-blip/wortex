import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { colors, gradients, radius } from '../theme';
import { games, GameItem } from '../data';

const { width } = Dimensions.get('window');
const GAP = 12;
const CARD_W = (width - GAP * 3) / 2;

function GameCard({ item, big }: { item: GameItem; big?: boolean }) {
  return (
    <TouchableOpacity activeOpacity={0.9} style={[styles.card, { width: big ? width - GAP * 2 : CARD_W, height: big ? 130 : CARD_W }]}>
      <LinearGradient colors={item.cover as [string, string]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill as any} />
      <Text style={[styles.emoji, { fontSize: big ? 70 : 52 }]}>{item.emoji}</Text>
      <View style={styles.cardInfo}>
        <Text style={styles.gameName}>{item.name}</Text>
        <View style={styles.playersRow}>
          <Ionicons name="people" size={11} color="rgba(255,255,255,0.9)" />
          <Text style={styles.players}>{item.players}</Text>
        </View>
      </View>
      <View style={styles.playBtn}>
        <Text style={styles.playText}>OYNA</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function GamesScreen() {
  return (
    <View style={styles.container}>
      <LinearGradient colors={gradients.brandVertical} style={StyleSheet.absoluteFill as any} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Oyunlar</Text>
        <View style={styles.coinPill}>
          <Text style={{ fontSize: 12 }}>🪙</Text>
          <Text style={styles.coinText}>128.450</Text>
          <Ionicons name="add-circle" size={16} color={colors.gold} />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: GAP, gap: GAP, paddingBottom: 90 }}>
        <GameCard item={games[0]} big />
        <View style={styles.sectionRow}>
          <Text style={styles.section}>🔥 Popüler Oyunlar</Text>
          <Text style={styles.more}>Tümü</Text>
        </View>
        <View style={styles.grid}>
          {games.slice(1).map((g) => (
            <GameCard key={g.id} item={g} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: GAP, paddingBottom: 8 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
  coinPill: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(0,0,0,0.3)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.pill },
  coinText: { color: colors.gold, fontWeight: '800', fontSize: 13 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  section: { color: '#fff', fontSize: 16, fontWeight: '800' },
  more: { color: colors.textMuted, fontSize: 13 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP, justifyContent: 'space-between' },
  card: { borderRadius: radius.lg, overflow: 'hidden', justifyContent: 'flex-end', padding: 12 },
  emoji: { position: 'absolute', top: 8, right: 10, opacity: 0.95 },
  cardInfo: {},
  gameName: { color: '#fff', fontSize: 18, fontWeight: '900' },
  playersRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  players: { color: 'rgba(255,255,255,0.95)', fontSize: 11, fontWeight: '600' },
  playBtn: { position: 'absolute', bottom: 12, right: 12, backgroundColor: 'rgba(0,0,0,0.35)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: radius.pill },
  playText: { color: '#fff', fontWeight: '800', fontSize: 12 },
});
