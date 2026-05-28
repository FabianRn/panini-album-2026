export type Rarity = 'common' | 'rare' | 'legendary' | 'chrome' | 'holographic' | 'bronze' | 'silver' | 'gold';
export type StickerType = 'player' | 'shield' | 'team' | 'group' | 'fifa' | 'cocacola' | 'special' | 'logo' | 'intro' | 'extra';
export type Variant = 'normal' | 'bronze' | 'silver' | 'gold';

export interface Sticker {
  id: string;
  number: number;
  name: string;
  team?: string;
  type?: StickerType;
  teamCode?: string;
  playerCode?: string;
  teamName?: string;
  teamFlag?: string;
  position?: string;
  image?: string;
  rarity: Rarity;
  variant?: Variant;
}

export interface TeamSticker extends Sticker {
  teamCode: string;
  teamName: string;
  teamFlag: string;
  position?: string;
}

export interface Team {
  code: string;
  name: string;
  group: string;
  flag: string;
  stickers: Sticker[];
  color?: string;
  groupColor?: { name: string; gradient: string; lightBg: string };
}

export interface AlbumGroup {
  id: string;
  name: string;
  stickers: Sticker[];
}

export interface StickerCount {
  owned: number;
  repeated: number;
  total: number;
}

export interface AlbumState {
  stickers: Record<string, StickerStatus>;
  notes: Record<string, string>;
  tradeOffers: TradeOffer[];
  purchaseHistory: PurchaseRecord[];
  duplicateCount: Record<string, number>;
  lastUpdated: string;
}

export type StickerStatus = 'missing' | 'owned' | 'repeated';

export interface TradeOffer {
  id: string;
  offerStickers: string[];
  requestStickers: string[];
  type: 'offering' | 'seeking';
  createdAt: Date;
}

export interface PurchaseRecord {
  id: string;
  date: Date;
  stickers: string[];
  price: number;
  source: string;
}

export interface Stats {
  totalStickers: number;
  ownedStickers: number;
  missingStickers: number;
  repeatedStickers: number;
  completionPercentage: number;
  groupsCompleted: number;
  totalGroups: number;
}

export const STICKER_TYPES = {
  player: 'player',
  shield: 'shield',
  group: 'group',
  special: 'special',
  fifa: 'fifa',
  cocacola: 'cocacola',
  intro: 'intro',
  extra: 'extra'
} as const;

export const RARITY = {
  common: 'common',
  rare: 'rare',
  legendary: 'legendary',
  chrome: 'chrome',
  holographic: 'holographic',
  bronze: 'bronze',
  silver: 'silver',
  gold: 'gold'
} as const;

export const VARIANT = {
  normal: 'normal',
  bronze: 'bronze',
  silver: 'silver',
  gold: 'gold'
} as const;

export const GROUP_COLORS: Record<string, { name: string; bg: string; gradient: string; lightBg: string; border: string }> = {
  A: { name: 'Rojo', bg: 'bg-red-500', gradient: 'from-red-600 to-red-500', lightBg: 'bg-red-50', border: 'border-red-500' },
  B: { name: 'Azul', bg: 'bg-blue-500', gradient: 'from-blue-600 to-blue-500', lightBg: 'bg-blue-50', border: 'border-blue-500' },
  C: { name: 'Verde', bg: 'bg-green-500', gradient: 'from-green-600 to-green-500', lightBg: 'bg-green-50', border: 'border-green-500' },
  D: { name: 'Naranja', bg: 'bg-orange-500', gradient: 'from-orange-600 to-orange-500', lightBg: 'bg-orange-50', border: 'border-orange-500' },
  E: { name: 'Púrpura', bg: 'bg-purple-500', gradient: 'from-purple-600 to-purple-500', lightBg: 'bg-purple-50', border: 'border-purple-500' },
  F: { name: 'Rosa', bg: 'bg-pink-500', gradient: 'from-pink-600 to-pink-500', lightBg: 'bg-pink-50', border: 'border-pink-500' },
  G: { name: 'Teal', bg: 'bg-teal-500', gradient: 'from-teal-600 to-teal-500', lightBg: 'bg-teal-50', border: 'border-teal-500' },
  H: { name: 'Ámbar', bg: 'bg-amber-500', gradient: 'from-amber-600 to-amber-500', lightBg: 'bg-amber-50', border: 'border-amber-500' },
  I: { name: 'Cian', bg: 'bg-cyan-500', gradient: 'from-cyan-600 to-cyan-500', lightBg: 'bg-cyan-50', border: 'border-cyan-500' },
  J: { name: 'Lima', bg: 'bg-lime-500', gradient: 'from-lime-600 to-lime-500', lightBg: 'bg-lime-50', border: 'border-lime-500' },
  K: { name: 'Coral', bg: 'bg-rose-500', gradient: 'from-rose-600 to-rose-500', lightBg: 'bg-rose-50', border: 'border-rose-500' },
  L: { name: 'Índigo', bg: 'bg-indigo-500', gradient: 'from-indigo-600 to-indigo-500', lightBg: 'bg-indigo-50', border: 'border-indigo-500' },
};