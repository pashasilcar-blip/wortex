import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Modal } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, gradients } from './src/theme';
import HomeScreen from './src/screens/HomeScreen';
import GamesScreen from './src/screens/GamesScreen';
import MessagesScreen from './src/screens/MessagesScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import RoomScreen from './src/screens/RoomScreen';

type TabKey = 'home' | 'games' | 'messages' | 'profile';

const tabs: { key: TabKey; label: string; icon: any; lib: 'ion' | 'mci' }[] = [
  { key: 'home', label: 'Keşfet', icon: 'compass', lib: 'ion' },
  { key: 'games', label: 'Oyunlar', icon: 'gamepad-variant', lib: 'mci' },
  { key: 'messages', label: 'Mesaj', icon: 'chatbubble', lib: 'ion' },
  { key: 'profile', label: 'Ben', icon: 'person', lib: 'ion' },
];

function Splash() {
  return (
    <View style={styles.splash}>
      <LinearGradient colors={['#B24BFF', '#7A18C7', '#4A1A8C']} style={StyleSheet.absoluteFill as any} />
      <LinearGradient colors={gradients.gold} style={styles.logo}>
        <MaterialCommunityIcons name="microphone-variant" size={54} color="#fff" />
      </LinearGradient>
      <Text style={styles.brand}>Wortex</Text>
      <Text style={styles.tagline}>Sesli Sohbet • Tanış • Eğlen</Text>
    </View>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<TabKey>('home');
  const [roomOpen, setRoomOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Splash />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SafeAreaView style={styles.root} edges={['top']}>
        <View style={{ flex: 1 }}>
          {tab === 'home' && <HomeScreen onOpenRoom={() => setRoomOpen(true)} />}
          {tab === 'games' && <GamesScreen />}
          {tab === 'messages' && <MessagesScreen />}
          {tab === 'profile' && <ProfileScreen />}
        </View>

        {/* Bottom tab bar with center mic button */}
        <View style={styles.tabBar}>
          {tabs.slice(0, 2).map((t) => (
            <TabButton key={t.key} tab={t} active={tab === t.key} onPress={() => setTab(t.key)} />
          ))}
          <TouchableOpacity style={styles.centerBtn} onPress={() => setRoomOpen(true)} activeOpacity={0.85}>
            <LinearGradient colors={gradients.pink} style={styles.centerInner}>
              <MaterialCommunityIcons name="microphone" size={26} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
          {tabs.slice(2).map((t) => (
            <TabButton key={t.key} tab={t} active={tab === t.key} onPress={() => setTab(t.key)} />
          ))}
        </View>
      </SafeAreaView>

      <Modal visible={roomOpen} animationType="slide" onRequestClose={() => setRoomOpen(false)}>
        <SafeAreaProvider>
          <StatusBar style="light" />
          <SafeAreaView style={{ flex: 1, backgroundColor: '#170A2E' }} edges={['top', 'bottom']}>
            <RoomScreen onClose={() => setRoomOpen(false)} />
          </SafeAreaView>
        </SafeAreaProvider>
      </Modal>
    </SafeAreaProvider>
  );
}

function TabButton({ tab, active, onPress }: { tab: (typeof tabs)[number]; active: boolean; onPress: () => void }) {
  const color = active ? colors.pink : colors.textMuted;
  return (
    <TouchableOpacity style={styles.tabBtn} onPress={onPress} activeOpacity={0.7}>
      {tab.lib === 'ion' ? (
        <Ionicons name={tab.icon} size={24} color={color} />
      ) : (
        <MaterialCommunityIcons name={tab.icon} size={24} color={color} />
      )}
      <Text style={[styles.tabLabel, { color }]}>{tab.label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  splash: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: { width: 108, height: 108, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  brand: { color: '#fff', fontSize: 42, fontWeight: '900', letterSpacing: 1 },
  tagline: { color: 'rgba(255,255,255,0.85)', fontSize: 14, marginTop: 6 },

  tabBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.bgDeep, borderTopWidth: 1, borderTopColor: colors.border, paddingBottom: 20, paddingTop: 8, height: 78 },
  tabBtn: { flex: 1, alignItems: 'center', gap: 3 },
  tabLabel: { fontSize: 11, fontWeight: '600' },
  centerBtn: { width: 60, alignItems: 'center', justifyContent: 'center', marginTop: -24 },
  centerInner: { width: 58, height: 58, borderRadius: 29, alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: colors.bgDeep },
});
