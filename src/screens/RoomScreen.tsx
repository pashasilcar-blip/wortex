import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, FlatList, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { colors, gradients, radius } from '../theme';
import { seats, roomMessages, gifts, SeatUser, Gift } from '../data';

const { width } = Dimensions.get('window');

function Seat({ user, index }: { user: SeatUser; index: number }) {
  const empty = !user.avatar;
  return (
    <View style={styles.seat}>
      <View style={styles.seatAvatarWrap}>
        {empty ? (
          <View style={styles.emptySeat}>
            <Ionicons name="add" size={22} color={colors.textMuted} />
          </View>
        ) : (
          <LinearGradient
            colors={user.speaking ? gradients.pink : ['transparent', 'transparent']}
            style={styles.speakRing}
          >
            <Image source={{ uri: user.avatar }} style={styles.seatAvatar} />
          </LinearGradient>
        )}
        {user.crown && (
          <View style={styles.crown}>
            <MaterialCommunityIcons name="crown" size={16} color={colors.gold} />
          </View>
        )}
        {!empty && (
          <View style={[styles.micDot, { backgroundColor: user.muted ? '#8B79AD' : colors.green }]}>
            <Ionicons name={user.muted ? 'mic-off' : 'mic'} size={9} color="#fff" />
          </View>
        )}
      </View>
      <Text style={styles.seatName} numberOfLines={1}>{empty ? `Koltuk ${index + 1}` : user.name}</Text>
      {!empty && user.contribution != null && (
        <View style={styles.contribPill}>
          <Text style={{ fontSize: 8 }}>💎</Text>
          <Text style={styles.contribText}>{(user.contribution / 1000).toFixed(1)}B</Text>
        </View>
      )}
    </View>
  );
}

function GiftPanel({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const [selected, setSelected] = useState<string>('g3');
  if (!visible) return null;
  return (
    <View style={styles.modalWrap}>
      <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={onClose} />
      <View style={styles.giftSheet}>
        <LinearGradient colors={['#2E1852', '#170A2E']} style={StyleSheet.absoluteFill as any} />
        <View style={styles.giftTabs}>
          {['Popüler', 'Lüks', 'VIP', 'Etkinlik'].map((t, i) => (
            <Text key={t} style={[styles.giftTab, i === 0 && styles.giftTabActive]}>{t}</Text>
          ))}
        </View>
        <FlatList
          data={gifts}
          keyExtractor={(g) => g.id}
          numColumns={4}
          scrollEnabled={false}
          columnWrapperStyle={{ gap: 8 }}
          contentContainerStyle={{ gap: 8, padding: 12 }}
          renderItem={({ item }: { item: Gift }) => (
            <TouchableOpacity
              onPress={() => setSelected(item.id)}
              style={[styles.giftItem, selected === item.id && styles.giftItemActive]}
            >
              <Text style={{ fontSize: 34 }}>{item.emoji}</Text>
              <Text style={styles.giftName}>{item.name}</Text>
              <View style={styles.giftPrice}>
                <Text style={{ fontSize: 9 }}>🪙</Text>
                <Text style={styles.giftPriceText}>{item.price}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
        <View style={styles.giftFooter}>
          <View style={styles.balance}>
            <Text style={{ fontSize: 12 }}>🪙</Text>
            <Text style={styles.balanceText}>128.450</Text>
            <Ionicons name="add-circle" size={16} color={colors.gold} />
          </View>
          <TouchableOpacity onPress={onClose}>
            <LinearGradient colors={gradients.pink} style={styles.sendGift}>
              <Text style={styles.sendGiftText}>Gönder</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function RoomScreen({ onClose }: { onClose: () => void }) {
  const [giftOpen, setGiftOpen] = useState(false);
  // room
  const host = seats[0];
  const rest = seats.slice(1);

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4A1A8C', '#2A0F52', '#140826']} style={StyleSheet.absoluteFill as any} />

      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.roomInfo}>
          <Image source={{ uri: host.avatar }} style={styles.roomHostAv} />
          <View>
            <Text style={styles.roomTitle} numberOfLines={1}>Canlı Sesli Sohbet 🎤</Text>
            <View style={styles.roomIdRow}>
              <Text style={styles.roomId}>ID: 88 520</Text>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineCount}>1.284 çevrimiçi</Text>
            </View>
          </View>
        </TouchableOpacity>
        <View style={styles.topRight}>
          <TouchableOpacity style={styles.followBtn}>
            <Text style={styles.followText}>+ Takip</Text>
          </TouchableOpacity>
          <View style={styles.faces}>
            {rest.slice(0, 3).map((u, i) => u.avatar ? (
              <Image key={i} source={{ uri: u.avatar }} style={[styles.faceAv, { marginLeft: i === 0 ? 0 : -10 }]} />
            ) : null)}
          </View>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Ionicons name="close" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 12 }}>
        {/* Host center stage */}
        <View style={styles.stage}>
          <View style={styles.hostBig}>
            <LinearGradient colors={gradients.gold} style={styles.hostGlow}>
              <Image source={{ uri: host.avatar }} style={styles.hostImg} />
            </LinearGradient>
            <View style={styles.hostCrown}>
              <MaterialCommunityIcons name="crown" size={20} color={colors.gold} />
            </View>
            <View style={styles.hostMic}>
              <Ionicons name="mic" size={11} color="#fff" />
            </View>
          </View>
          <Text style={styles.hostBigName}>{host.name} 👑</Text>
          <View style={styles.hostContrib}>
            <Text style={{ fontSize: 10 }}>💎</Text>
            <Text style={styles.hostContribText}>128.9B</Text>
          </View>
        </View>

        {/* Seat grid */}
        <View style={styles.grid}>
          {rest.map((u, i) => (
            <Seat key={u.id} user={u} index={i} />
          ))}
        </View>

        {/* Reward / event banner */}
        <LinearGradient colors={gradients.cardC} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.eventBanner}>
          <MaterialCommunityIcons name="gift" size={18} color="#fff" />
          <Text style={styles.eventText}>Haftalık hediye sıralamasında 1. ol, ödülü kap!</Text>
          <Ionicons name="chevron-forward" size={16} color="#fff" />
        </LinearGradient>

        {/* Chat */}
        <View style={styles.chat}>
          {roomMessages.map((m) => (
            m.system ? (
              <View key={m.id} style={styles.sysMsg}>
                <Text style={styles.sysMsgText}>{m.text}</Text>
              </View>
            ) : (
              <View key={m.id} style={styles.msg}>
                <Image source={{ uri: m.avatar }} style={styles.msgAv} />
                <View style={styles.msgBubble}>
                  <View style={styles.msgHead}>
                    <LinearGradient colors={gradients.gold} style={styles.msgLevel}>
                      <Text style={styles.msgLevelText}>Lv.{m.level}</Text>
                    </LinearGradient>
                    <Text style={styles.msgName}>{m.name}</Text>
                  </View>
                  <Text style={styles.msgText}>{m.text}</Text>
                </View>
              </View>
            )
          ))}
        </View>
      </ScrollView>

      {/* Bottom bar */}
      <View style={styles.bottomBar}>
        <View style={styles.inputBox}>
          <Text style={styles.inputPlaceholder}>Mesaj yaz...</Text>
        </View>
        <TouchableOpacity style={styles.micBtn}>
          <Ionicons name="mic" size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.circleBtn}>
          <MaterialCommunityIcons name="emoticon-happy-outline" size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.circleBtn}>
          <FontAwesome5 name="dice" size={18} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setGiftOpen(true)}>
          <LinearGradient colors={gradients.pink} style={styles.giftBtn}>
            <MaterialCommunityIcons name="gift" size={22} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <GiftPanel visible={giftOpen} onClose={() => setGiftOpen(false)} />
    </View>
  );
}

const SEAT_W = (width - 24 - 24) / 4;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#170A2E' },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, paddingBottom: 8 },
  roomInfo: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1, backgroundColor: 'rgba(0,0,0,0.25)', padding: 4, paddingRight: 12, borderRadius: radius.pill },
  roomHostAv: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.surface2 },
  roomTitle: { color: '#fff', fontWeight: '800', fontSize: 13, maxWidth: 150 },
  roomIdRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 1 },
  roomId: { color: colors.textMuted, fontSize: 10 },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.green },
  onlineCount: { color: colors.textDim, fontSize: 10 },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: 8, marginLeft: 8 },
  followBtn: { backgroundColor: colors.pink, paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.pill },
  followText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  faces: { flexDirection: 'row' },
  faceAv: { width: 26, height: 26, borderRadius: 13, borderWidth: 1.5, borderColor: '#2A0F52', backgroundColor: colors.surface2 },
  closeBtn: { width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },

  stage: { alignItems: 'center', marginTop: 8, marginBottom: 16 },
  hostBig: { width: 92, height: 92 },
  hostGlow: { width: 92, height: 92, borderRadius: 46, alignItems: 'center', justifyContent: 'center' },
  hostImg: { width: 82, height: 82, borderRadius: 41, backgroundColor: colors.surface2 },
  hostCrown: { position: 'absolute', top: -8, alignSelf: 'center', left: 36 },
  hostMic: { position: 'absolute', bottom: 2, right: 6, width: 22, height: 22, borderRadius: 11, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#2A0F52' },
  hostBigName: { color: '#fff', fontWeight: '800', fontSize: 15, marginTop: 8 },
  hostContrib: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: 'rgba(0,0,0,0.3)', paddingHorizontal: 8, paddingVertical: 2, borderRadius: radius.pill, marginTop: 4 },
  hostContribText: { color: colors.gold, fontSize: 10, fontWeight: '700' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, gap: 8, justifyContent: 'space-between' },
  seat: { width: SEAT_W, alignItems: 'center', marginBottom: 14 },
  seatAvatarWrap: { width: 58, height: 58, alignItems: 'center', justifyContent: 'center' },
  speakRing: { width: 58, height: 58, borderRadius: 29, alignItems: 'center', justifyContent: 'center' },
  seatAvatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: colors.surface2 },
  emptySeat: { width: 54, height: 54, borderRadius: 27, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.2)', borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.05)' },
  crown: { position: 'absolute', top: -6, alignSelf: 'center' },
  micDot: { position: 'absolute', bottom: 0, right: 4, width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#2A0F52' },
  seatName: { color: colors.textDim, fontSize: 11, marginTop: 4, maxWidth: SEAT_W },
  contribPill: { flexDirection: 'row', alignItems: 'center', gap: 2, marginTop: 2 },
  contribText: { color: colors.gold, fontSize: 9, fontWeight: '700' },

  eventBanner: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 12, marginTop: 4, paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.pill },
  eventText: { color: '#fff', fontSize: 11, fontWeight: '700', flex: 1 },

  chat: { paddingHorizontal: 12, marginTop: 14, gap: 8 },
  sysMsg: { backgroundColor: 'rgba(160,32,240,0.2)', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 6, borderRadius: radius.md, maxWidth: '90%' },
  sysMsgText: { color: '#E0C7FF', fontSize: 11 },
  msg: { flexDirection: 'row', gap: 8, alignItems: 'flex-start', maxWidth: '92%' },
  msgAv: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.surface2 },
  msgBubble: { backgroundColor: 'rgba(0,0,0,0.28)', borderRadius: radius.md, paddingHorizontal: 10, paddingVertical: 6, flexShrink: 1 },
  msgHead: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 2 },
  msgLevel: { paddingHorizontal: 5, borderRadius: radius.sm },
  msgLevelText: { color: '#5A2B00', fontSize: 9, fontWeight: '800' },
  msgName: { color: colors.gold, fontSize: 11, fontWeight: '700' },
  msgText: { color: '#fff', fontSize: 13 },

  bottomBar: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 8, paddingBottom: 12 },
  inputBox: { flex: 1, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: radius.pill, paddingHorizontal: 16, paddingVertical: 10 },
  inputPlaceholder: { color: colors.textMuted, fontSize: 13 },
  micBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  circleBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  giftBtn: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },

  modalWrap: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'flex-end' },
  modalBackdrop: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.4)' },
  giftSheet: { position: 'absolute', bottom: 0, left: 0, right: 0, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, overflow: 'hidden', paddingBottom: 16 },
  giftTabs: { flexDirection: 'row', gap: 18, paddingHorizontal: 16, paddingTop: 16 },
  giftTab: { color: colors.textMuted, fontSize: 14, fontWeight: '600' },
  giftTabActive: { color: '#fff', fontWeight: '800' },
  giftItem: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: radius.md, borderWidth: 1, borderColor: 'transparent' },
  giftItemActive: { borderColor: colors.pink, backgroundColor: 'rgba(255,62,154,0.12)' },
  giftName: { color: colors.textDim, fontSize: 11, marginTop: 2 },
  giftPrice: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  giftPriceText: { color: colors.gold, fontSize: 10, fontWeight: '700' },
  giftFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, marginTop: 4 },
  balance: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  balanceText: { color: colors.gold, fontWeight: '800', fontSize: 14 },
  sendGift: { paddingHorizontal: 34, paddingVertical: 10, borderRadius: radius.pill },
  sendGiftText: { color: '#fff', fontWeight: '800', fontSize: 14 },
});
