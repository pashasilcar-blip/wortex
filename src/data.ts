export type Room = {
  id: string;
  title: string;
  host: string;
  hostAvatar: string;
  cover: string;
  listeners: number;
  tag: string;
  tagColor: string;
  country: string;
  members: string[];
  hot?: boolean;
};

export type ChatUser = {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread?: number;
  online?: boolean;
};

export type GameItem = {
  id: string;
  name: string;
  players: string;
  cover: string[];
  emoji: string;
};

export type Gift = {
  id: string;
  name: string;
  price: number;
  emoji: string;
};

export type SeatUser = {
  id: string;
  name: string;
  avatar: string;
  muted?: boolean;
  speaking?: boolean;
  crown?: boolean;
  contribution?: number;
};

const av = (n: number) => `https://i.pravatar.cc/200?img=${n}`;
const cover = (id: number) => `https://picsum.photos/seed/hiya${id}/400/400`;

export const rooms: Room[] = [
  { id: 'r1', title: 'Canlı Sesli Sohbet 🎤', host: 'Aylin', hostAvatar: av(5), cover: cover(1), listeners: 1284, tag: 'Popüler', tagColor: '#FF3E9A', country: '🇹🇷', members: [av(5), av(12), av(23), av(31)], hot: true },
  { id: 'r2', title: 'Günlük Muhabbet Odası', host: 'Zeynep', hostAvatar: av(9), cover: cover(2), listeners: 842, tag: 'Sohbet', tagColor: '#A020F0', country: '🇹🇷', members: [av(9), av(15), av(44)] },
  { id: 'r3', title: 'Ludo Turnuvası 🎲', host: 'Emir', hostAvatar: av(11), cover: cover(3), listeners: 526, tag: 'Oyun', tagColor: '#3AA0FF', country: '🇦🇿', members: [av(11), av(18), av(27), av(33)], hot: true },
  { id: 'r4', title: 'Şarkı Söyle 🎶', host: 'Melis', hostAvatar: av(16), cover: cover(4), listeners: 2103, tag: 'Yetenek', tagColor: '#FFC93C', country: '🇹🇷', members: [av(16), av(21), av(38)] },
  { id: 'r5', title: 'Online Parti 🎉', host: 'Kerem', hostAvatar: av(13), cover: cover(5), listeners: 671, tag: 'Parti', tagColor: '#2ED573', country: '🇸🇦', members: [av(13), av(29), av(41)] },
  { id: 'r6', title: 'Sevdiğini Seç 💘', host: 'Deniz', hostAvatar: av(20), cover: cover(6), listeners: 954, tag: 'Flört', tagColor: '#FF6FB5', country: '🇹🇷', members: [av(20), av(24), av(36)], hot: true },
  { id: 'r7', title: 'Domino Zafer 🁢', host: 'Barış', hostAvatar: av(25), cover: cover(7), listeners: 388, tag: 'Oyun', tagColor: '#3AA0FF', country: '🇪🇬', members: [av(25), av(28)] },
  { id: 'r8', title: 'Gece Sohbeti 🌙', host: 'Ece', hostAvatar: av(32), cover: cover(8), listeners: 1490, tag: 'Popüler', tagColor: '#FF3E9A', country: '🇹🇷', members: [av(32), av(34), av(39), av(45)] },
];

export const homeTabs = ['Popüler', 'Yeni', 'Parti', 'Oyun', 'Ülke'];

export const banners = [
  { id: 'b1', title: 'Bize Katıl,\nÖzgürce Eğlen!', cta: 'Wortex', grad: 'cardA' as const },
  { id: 'b2', title: 'Domino\'da\nZafer Kazan', cta: 'Oyna', grad: 'cardC' as const },
  { id: 'b3', title: 'Ailene\nKatıl', cta: 'Keşfet', grad: 'cardD' as const },
];

export const seats: SeatUser[] = [
  { id: 's1', name: 'Aylin', avatar: av(5), crown: true, speaking: true, contribution: 128900 },
  { id: 's2', name: 'Mert', avatar: av(12), speaking: true, contribution: 45200 },
  { id: 's3', name: 'Selin', avatar: av(23), muted: true, contribution: 22100 },
  { id: 's4', name: 'Can', avatar: av(31), contribution: 18700 },
  { id: 's5', name: 'Nur', avatar: av(44), speaking: true, contribution: 9800 },
  { id: 's6', name: '', avatar: '' },
  { id: 's7', name: 'Ali', avatar: av(27), muted: true, contribution: 6400 },
  { id: 's8', name: '', avatar: '' },
  { id: 's9', name: 'Ada', avatar: av(38), contribution: 3200 },
];

export const roomMessages = [
  { id: 'm1', name: 'Sistem', text: 'Odaya hoş geldin! Lütfen topluluk kurallarına uy 💜', system: true },
  { id: 'm2', name: 'Mert', text: 'Selam millet 👋', level: 32, avatar: av(12) },
  { id: 'm3', name: 'Selin', text: 'Bugün ses çok net 🔥', level: 18, avatar: av(23) },
  { id: 'm4', name: 'Can', text: 'Aylin sesin harika 🎤', level: 25, avatar: av(31) },
  { id: 'm5', name: 'Nur', text: 'Hediye yağmuru başlasın 🎁', level: 41, avatar: av(44) },
];

export const gifts: Gift[] = [
  { id: 'g1', name: 'Gül', price: 10, emoji: '🌹' },
  { id: 'g2', name: 'Kalp', price: 20, emoji: '💖' },
  { id: 'g3', name: 'Taç', price: 99, emoji: '👑' },
  { id: 'g4', name: 'Balon', price: 50, emoji: '🎈' },
  { id: 'g5', name: 'Yüzük', price: 520, emoji: '💍' },
  { id: 'g6', name: 'Araba', price: 1999, emoji: '🏎️' },
  { id: 'g7', name: 'Roket', price: 3000, emoji: '🚀' },
  { id: 'g8', name: 'Kale', price: 9999, emoji: '🏰' },
  { id: 'g9', name: 'Elmas', price: 500, emoji: '💎' },
  { id: 'g10', name: 'Yıldız', price: 30, emoji: '⭐' },
  { id: 'g11', name: 'Aslan', price: 6666, emoji: '🦁' },
  { id: 'g12', name: 'Uçak', price: 2500, emoji: '✈️' },
];

export const games: GameItem[] = [
  { id: 'ga1', name: 'Ludo', players: '12.4B', cover: ['#FF7EB3', '#9B5CFF'], emoji: '🎲' },
  { id: 'ga2', name: 'Uno', players: '8.9B', cover: ['#5D9CFF', '#7A5CFF'], emoji: '🃏' },
  { id: 'ga3', name: 'Domino', players: '6.1B', cover: ['#FFB65C', '#FF5C8A'], emoji: '🁢' },
  { id: 'ga4', name: 'Bingo', players: '4.7B', cover: ['#4CE0B3', '#3A9CFF'], emoji: '🎱' },
  { id: 'ga5', name: 'Teen Patti', players: '3.2B', cover: ['#B24BFF', '#FF2E93'], emoji: '🂡' },
  { id: 'ga6', name: 'Fruit', players: '2.8B', cover: ['#FF6B6B', '#FFD93D'], emoji: '🍉' },
  { id: 'ga7', name: 'Roulette', players: '2.1B', cover: ['#2ED573', '#0abde3'], emoji: '🎡' },
  { id: 'ga8', name: 'Greedy', players: '1.9B', cover: ['#f368e0', '#ff9ff3'], emoji: '🐍' },
];

export const chats: ChatUser[] = [
  { id: 'c1', name: 'Wortex Ekibi', avatar: av(50), lastMessage: 'Hoş geldin! Hediyeni almayı unutma 🎁', time: '09:24', unread: 2, online: true },
  { id: 'c2', name: 'Zeynep', avatar: av(9), lastMessage: 'Akşam odaya gelecek misin?', time: '08:11', unread: 5, online: true },
  { id: 'c3', name: 'Emir', avatar: av(11), lastMessage: 'Ludo maçı için hazır ol 🎲', time: 'Dün', online: true },
  { id: 'c4', name: 'Melis', avatar: av(16), lastMessage: 'Sesin çok güzeldi bu gece 🎶', time: 'Dün' },
  { id: 'c5', name: 'Kerem', avatar: av(13), lastMessage: 'Teşekkürler hediyeler için 💜', time: 'Pzt' },
  { id: 'c6', name: 'Deniz', avatar: av(20), lastMessage: 'Sen yazdın: Görüşürüz!', time: 'Paz' },
];

export const me = {
  name: 'Anıl',
  id: 'ID: 88 520 314',
  avatar: av(68),
  level: 47,
  vip: 6,
  coins: 128450,
  diamonds: 9820,
  followers: 1243,
  following: 328,
  friends: 156,
  badges: ['👑', '🔥', '💎', '🎤', '⭐'],
};
