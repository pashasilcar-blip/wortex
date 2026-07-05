import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, FlatList, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, gradients, radius } from '../theme';
import { rooms, homeTabs, banners, me, Room } from '../data';
import { Avatar, CoinPill } from '../components/ui';

const { width } = Dimensions.get('window');
const GAP = 12;
const CARD_W = (width - GAP * 3) / 2;

function Banner({ item }: { item: (typeof banners)[number] }) {
  return (
    <LinearGradient colors={gradients[item.grad]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.banner}>
      <View style={{ flex: 1 }}>
        <Text style={styles.bannerTitle}>{item.title}</Text>
        <View style={styles.bannerCta}>
          <Text style={styles.bannerCtaText}>{item.cta}</Text>
        </View>
      </View>
      <MaterialCommunityIcons name="party-popper" size={54} color="rgba(255,255,255,0.85)" />
    </LinearGradient>
  );
}

function RoomCard({ item }: { item: Room }) {
  return (
    <TouchableOpacity activeOpacity={0.85} style={styles.card}>
      <Image source={{ uri: item.cover }} style={styles.cardCover} />
      <LinearGradient colors={['transparent', 'rgba(20,8,40,0.9)']} style={StyleSheet.absoluteFill as any} />
      <View style={styles.cardTop}>
        <View style={[styles.pill, { backgroundColor: item.tagColor }]}>
          <Text style={styles.pillText}>{item.tag}</Text>
        </View>
        <View style={styles.livePill}>
          <MaterialCommunityIcons name="waveform" size={12} color="#fff" />
          <Text style={styles.liveText}>{item.listeners > 999 ? (item.listeners / 1000).toFixed(1) + 'B' : item.listeners}</Text>
        </View>
      </View>
      {item.hot && (
        <View style={styles.hotTag}>
          <Text style={styles.hotText}>🔥 HOT</Text>
        </View>
      )}
      <View style={styles.cardBottom}>
        <Text style={styles.cardTitle} numberOfLines={1}>{item.country} {item.title}</Text>
        <View style={styles.cardHostRow}>
          <Image source={{ uri: item.hostAvatar }} style={styles.hostAv} />
          <Text style={styles.hostName} numberOfLines={1}>{item.host}</Text>
          <View style={styles.memberStack}>
            {item.members.slice(0, 3).map((m, i) => (
              <Image key={i} source={{ uri: m }} style={[styles.memberAv, { marginLeft: i === 0 ? 0 : -8 }]} />
            ))}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen({ onOpenRoom }: { onOpenRoom: () => void }) {
  const [tab, setTab] = useState(0);

  return (
    <View style={styles.container}>
      <LinearGradient colors={gradients.brandVertical} style={StyleSheet.absoluteFill as any} />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.profileChip}>
          <Avatar uri={me.avatar} size={34} ringColors={gradients.gold} />
          <View>
            <Text style={styles.helloName}>{me.name}</Text>
            <View style={styles.lvRow}>
              <MaterialCommunityIcons name="crown" size={11} color={colors.gold} />
              <Text style={styles.lvText}>Lv.{me.level}</Text>
            </View>
          </View>
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <CoinPill amount={me.coins} />
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="search" size={20} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <MaterialCommunityIcons name="trophy" size={20} color={colors.gold} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tabs */}
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>
          {homeTabs.map((t, i) => (
            <TouchableOpacity key={t} onPress={() => setTab(i)} style={styles.tabItem}>
              <Text style={[styles.tabText, tab === i && styles.tabTextActive]}>{t}</Text>
              {tab === i && <LinearGradient colors={gradients.pink} style={styles.tabUnderline} />}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={rooms}
        keyExtractor={(r) => r.id}
        numColumns={2}
        columnWrapperStyle={{ paddingHorizontal: GAP, gap: GAP }}
        contentContainerStyle={{ paddingBottom: 24, gap: GAP }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <FlatList
            data={banners}
            keyExtractor={(b) => b.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: GAP, gap: GAP, paddingVertical: 4 }}
            renderItem={({ item }) => <Banner item={item} />}
            style={{ marginBottom: 8 }}
          />
        }
        renderItem={({ item }) => (
          <View onTouchEnd={onOpenRoom}>
            <RoomCard item={item} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: GAP, paddingBottom: 8 },
  profileChip: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  helloName: { color: '#fff', fontWeight: '700', fontSize: 14 },
  lvRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  lvText: { color: colors.gold, fontSize: 11, fontWeight: '700' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  iconBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.10)', alignItems: 'center', justifyContent: 'center' },

  tabs: { paddingHorizontal: GAP, gap: 20, paddingVertical: 10 },
  tabItem: { alignItems: 'center' },
  tabText: { color: colors.textMuted, fontSize: 15, fontWeight: '600' },
  tabTextActive: { color: '#fff', fontSize: 16, fontWeight: '800' },
  tabUnderline: { height: 3, width: 22, borderRadius: 3, marginTop: 4 },

  banner: { width: width - GAP * 2 - 40, height: 108, borderRadius: radius.lg, padding: 16, flexDirection: 'row', alignItems: 'center', overflow: 'hidden' },
  bannerTitle: { color: '#fff', fontSize: 18, fontWeight: '800', lineHeight: 22 },
  bannerCta: { backgroundColor: 'rgba(255,255,255,0.9)', alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 5, borderRadius: radius.pill, marginTop: 8 },
  bannerCtaText: { color: colors.primaryDeep, fontWeight: '800', fontSize: 12 },

  card: { width: CARD_W, height: CARD_W * 1.15, borderRadius: radius.lg, overflow: 'hidden', backgroundColor: colors.card },
  cardCover: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', padding: 8 },
  pill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.sm },
  pillText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  livePill: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: 'rgba(0,0,0,0.4)', paddingHorizontal: 7, paddingVertical: 3, borderRadius: radius.pill },
  liveText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  hotTag: { position: 'absolute', top: 40, left: 8, backgroundColor: 'rgba(255,62,154,0.9)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: radius.sm },
  hotText: { color: '#fff', fontSize: 9, fontWeight: '800' },
  cardBottom: { marginTop: 'auto', padding: 10 },
  cardTitle: { color: '#fff', fontWeight: '800', fontSize: 13, marginBottom: 6 },
  cardHostRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  hostAv: { width: 20, height: 20, borderRadius: 10, backgroundColor: colors.surface2 },
  hostName: { color: colors.textDim, fontSize: 11, flexShrink: 1 },
  memberStack: { flexDirection: 'row', marginLeft: 'auto' },
  memberAv: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: colors.bg, backgroundColor: colors.surface2 },
});
