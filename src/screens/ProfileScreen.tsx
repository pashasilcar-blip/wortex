import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { colors, gradients, radius } from '../theme';
import { me } from '../data';

const wallet = [
  { label: 'Coin', value: me.coins, icon: '🪙', color: '#FFC93C' },
  { label: 'Elmas', value: me.diamonds, icon: '💎', color: '#3AA0FF' },
];

const menu = [
  { icon: 'diamond-stone', label: 'VIP Merkezi', tint: '#FFC93C', sub: 'VIP 6' },
  { icon: 'wallet', label: 'Cüzdanım', tint: '#2ED573' },
  { icon: 'shopping', label: 'Mağaza', tint: '#FF3E9A' },
  { icon: 'car-sports', label: 'Garajım', tint: '#3AA0FF', sub: '3 araç' },
  { icon: 'account-group', label: 'Ailem', tint: '#A020F0' },
  { icon: 'medal', label: 'Rozetlerim', tint: '#FF9F43' },
  { icon: 'cog', label: 'Ayarlar', tint: '#8B79AD' },
] as const;

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 90 }}>
        <LinearGradient colors={gradients.header} style={styles.top}>
          <View style={styles.topBar}>
            <Text style={styles.topTitle}>Profil</Text>
            <TouchableOpacity>
              <Ionicons name="settings-outline" size={22} color="#fff" />
            </TouchableOpacity>
          </View>
          <View style={styles.profileRow}>
            <LinearGradient colors={gradients.gold} style={styles.avatarRing}>
              <Image source={{ uri: me.avatar }} style={styles.avatar} />
            </LinearGradient>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{me.name}</Text>
              <Text style={styles.id}>{me.id}</Text>
              <View style={styles.badgeRow}>
                <LinearGradient colors={gradients.gold} style={styles.lvBadge}>
                  <MaterialCommunityIcons name="crown" size={11} color="#5A2B00" />
                  <Text style={styles.lvText}>Lv.{me.level}</Text>
                </LinearGradient>
                <LinearGradient colors={gradients.pink} style={styles.vipBadge}>
                  <Text style={styles.vipText}>VIP {me.vip}</Text>
                </LinearGradient>
                <View style={styles.emojiBadges}>
                  {me.badges.map((b, i) => (
                    <Text key={i} style={{ fontSize: 14 }}>{b}</Text>
                  ))}
                </View>
              </View>
            </View>
          </View>

          <View style={styles.statsRow}>
            {[
              { n: me.following, l: 'Takip' },
              { n: me.followers, l: 'Takipçi' },
              { n: me.friends, l: 'Arkadaş' },
            ].map((s) => (
              <View key={s.l} style={styles.stat}>
                <Text style={styles.statN}>{s.n.toLocaleString('tr-TR')}</Text>
                <Text style={styles.statL}>{s.l}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        {/* Wallet */}
        <View style={styles.wallet}>
          {wallet.map((w) => (
            <View key={w.label} style={styles.walletItem}>
              <Text style={{ fontSize: 20 }}>{w.icon}</Text>
              <View>
                <Text style={[styles.walletVal, { color: w.color }]}>{w.value.toLocaleString('tr-TR')}</Text>
                <Text style={styles.walletLabel}>{w.label}</Text>
              </View>
            </View>
          ))}
          <TouchableOpacity>
            <LinearGradient colors={gradients.gold} style={styles.topupBtn}>
              <Text style={styles.topupText}>Yükle</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Level progress */}
        <View style={styles.levelCard}>
          <View style={styles.levelHead}>
            <Text style={styles.levelText}>Seviye {me.level}</Text>
            <Text style={styles.levelNext}>Lv.{me.level + 1}</Text>
          </View>
          <View style={styles.progressTrack}>
            <LinearGradient colors={gradients.pink} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[styles.progressFill, { width: '68%' }]} />
          </View>
          <Text style={styles.levelHint}>Sonraki seviyeye 3.200 aktiflik puanı</Text>
        </View>

        {/* Menu */}
        <View style={styles.menu}>
          {menu.map((m) => (
            <TouchableOpacity key={m.label} style={styles.menuRow} activeOpacity={0.7}>
              <View style={[styles.menuIcon, { backgroundColor: m.tint + '22' }]}>
                <MaterialCommunityIcons name={m.icon as any} size={20} color={m.tint} />
              </View>
              <Text style={styles.menuLabel}>{m.label}</Text>
              {'sub' in m && m.sub ? <Text style={styles.menuSub}>{m.sub}</Text> : null}
              <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  top: { paddingTop: 8, paddingHorizontal: 16, paddingBottom: 20, borderBottomLeftRadius: radius.xl, borderBottomRightRadius: radius.xl },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  topTitle: { color: '#fff', fontSize: 20, fontWeight: '800' },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 16 },
  avatarRing: { width: 78, height: 78, borderRadius: 39, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 68, height: 68, borderRadius: 34, backgroundColor: colors.surface2 },
  name: { color: '#fff', fontSize: 20, fontWeight: '800' },
  id: { color: 'rgba(255,255,255,0.75)', fontSize: 12, marginTop: 2 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  lvBadge: { flexDirection: 'row', alignItems: 'center', gap: 2, paddingHorizontal: 7, paddingVertical: 2, borderRadius: radius.pill },
  lvText: { color: '#5A2B00', fontSize: 11, fontWeight: '800' },
  vipBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: radius.pill },
  vipText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  emojiBadges: { flexDirection: 'row', gap: 2 },
  statsRow: { flexDirection: 'row', marginTop: 18, backgroundColor: 'rgba(0,0,0,0.18)', borderRadius: radius.lg, paddingVertical: 12 },
  stat: { flex: 1, alignItems: 'center' },
  statN: { color: '#fff', fontSize: 17, fontWeight: '800' },
  statL: { color: 'rgba(255,255,255,0.75)', fontSize: 12, marginTop: 2 },

  wallet: { flexDirection: 'row', alignItems: 'center', gap: 20, backgroundColor: colors.surface, marginHorizontal: 16, marginTop: 16, padding: 16, borderRadius: radius.lg },
  walletItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  walletVal: { fontSize: 16, fontWeight: '800' },
  walletLabel: { color: colors.textMuted, fontSize: 11 },
  topupBtn: { marginLeft: 'auto', paddingHorizontal: 18, paddingVertical: 8, borderRadius: radius.pill },
  topupText: { color: '#5A2B00', fontWeight: '800', fontSize: 13 },

  levelCard: { backgroundColor: colors.surface, marginHorizontal: 16, marginTop: 12, padding: 16, borderRadius: radius.lg },
  levelHead: { flexDirection: 'row', justifyContent: 'space-between' },
  levelText: { color: '#fff', fontWeight: '800', fontSize: 14 },
  levelNext: { color: colors.textMuted, fontSize: 13 },
  progressTrack: { height: 8, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 4, marginTop: 10, overflow: 'hidden' },
  progressFill: { height: 8, borderRadius: 4 },
  levelHint: { color: colors.textMuted, fontSize: 11, marginTop: 8 },

  menu: { backgroundColor: colors.surface, marginHorizontal: 16, marginTop: 12, borderRadius: radius.lg, overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: colors.border },
  menuIcon: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { color: '#fff', fontSize: 14, fontWeight: '600', flex: 1 },
  menuSub: { color: colors.textMuted, fontSize: 12 },
});
