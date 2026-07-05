import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, gradients, radius } from '../theme';
import { chats } from '../data';

const quick = [
  { icon: 'account-heart', label: 'Beğeniler', color: '#FF3E9A' },
  { icon: 'account-multiple', label: 'Yeni Takipçi', color: '#A020F0' },
  { icon: 'gift', label: 'Hediyeler', color: '#FFC93C' },
  { icon: 'bell', label: 'Bildirim', color: '#3AA0FF' },
] as const;

export default function MessagesScreen() {
  return (
    <View style={styles.container}>
      <LinearGradient colors={gradients.brandVertical} style={StyleSheet.absoluteFill as any} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mesajlar</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <MaterialCommunityIcons name="account-plus" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 90 }}>
        <View style={styles.quickRow}>
          {quick.map((q) => (
            <TouchableOpacity key={q.label} style={styles.quick}>
              <LinearGradient colors={[q.color, q.color]} style={styles.quickIcon}>
                <MaterialCommunityIcons name={q.icon as any} size={22} color="#fff" />
              </LinearGradient>
              <Text style={styles.quickLabel}>{q.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.section}>Sohbetler</Text>
        {chats.map((c) => (
          <TouchableOpacity key={c.id} style={styles.row} activeOpacity={0.7}>
            <View>
              <Image source={{ uri: c.avatar }} style={styles.avatar} />
              {c.online && <View style={styles.onlineDot} />}
            </View>
            <View style={styles.rowMid}>
              <Text style={styles.name}>{c.name}</Text>
              <Text style={styles.msg} numberOfLines={1}>{c.lastMessage}</Text>
            </View>
            <View style={styles.rowRight}>
              <Text style={styles.time}>{c.time}</Text>
              {!!c.unread && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{c.unread}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 8 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
  iconBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  quickRow: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 12 },
  quick: { alignItems: 'center', gap: 6 },
  quickIcon: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { color: colors.textDim, fontSize: 11 },
  section: { color: '#fff', fontSize: 15, fontWeight: '800', paddingHorizontal: 16, paddingVertical: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 10 },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.surface2 },
  onlineDot: { position: 'absolute', bottom: 1, right: 1, width: 13, height: 13, borderRadius: 7, backgroundColor: colors.green, borderWidth: 2, borderColor: colors.bg },
  rowMid: { flex: 1, gap: 3 },
  name: { color: '#fff', fontWeight: '700', fontSize: 15 },
  msg: { color: colors.textMuted, fontSize: 13 },
  rowRight: { alignItems: 'flex-end', gap: 5 },
  time: { color: colors.textMuted, fontSize: 11 },
  badge: { backgroundColor: colors.pink, minWidth: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '800' },
});
