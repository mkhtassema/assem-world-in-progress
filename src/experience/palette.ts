export type Theme = 'light' | 'dark';
export const palettes = {
  light: { bg: '#F4F1EB', stone: '#C8C1B5', pale: '#E4DFD5', sage: '#A7B0A1', silver: '#B9B9B4', ink: '#20201E', rock: '#B4AC9E', sky: '#FFFDF7', ground: '#A89F90', sun: 2.1, ambient: 1.25, fill: 0.1 },
  dark: { bg: '#20201E', stone: '#8F8A80', pale: '#ABA69B', sage: '#7E8A77', silver: '#C9C9C3', ink: '#D8D6CF', rock: '#625E55', sky: '#C9CBCB', ground: '#8B877D', sun: 1.7, ambient: 1.55, fill: 0.85 },
} as const;
export type Tone = 'stone' | 'pale' | 'sage' | 'silver' | 'ink' | 'rock';
