export const colors = {
  bg: '#170A2E',
  bgDeep: '#0E0620',
  surface: '#241141',
  surface2: '#2E1852',
  card: '#2A1650',
  primary: '#A020F0',
  primaryDeep: '#7A18C7',
  pink: '#FF3E9A',
  magenta: '#E92FD0',
  gold: '#FFC93C',
  goldDeep: '#F5A623',
  green: '#2ED573',
  blue: '#3AA0FF',
  text: '#FFFFFF',
  textDim: '#C9B8E4',
  textMuted: '#8B79AD',
  border: 'rgba(255,255,255,0.08)',
  chip: 'rgba(255,255,255,0.10)',
};

export const gradients = {
  brand: ['#B24BFF', '#7A18C7'] as const,
  brandVertical: ['#3B1D66', '#170A2E'] as const,
  pink: ['#FF6FB5', '#FF2E93'] as const,
  gold: ['#FFE07A', '#F5A623'] as const,
  room: ['#5B2A9D', '#2A1650'] as const,
  header: ['#7A2CC8', '#4A1A8C'] as const,
  seat: ['#6B3FB0', '#3A1C6B'] as const,
  cardA: ['#FF7EB3', '#9B5CFF'] as const,
  cardB: ['#5D9CFF', '#7A5CFF'] as const,
  cardC: ['#FFB65C', '#FF5C8A'] as const,
  cardD: ['#4CE0B3', '#3A9CFF'] as const,
  live: ['#FF4E88', '#B24BFF'] as const,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
};

export const spacing = (n: number) => n * 4;
