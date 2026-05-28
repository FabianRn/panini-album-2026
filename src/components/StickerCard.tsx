import React from 'react';
import { Sticker } from '../types';
import { useAlbum } from '../context/AlbumContext';
import { Shield, Users, Star, Trophy, Sparkles } from 'lucide-react';

interface StickerCardProps {
  sticker: Sticker;
  showDetails?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export default function StickerCard({ sticker, showDetails = true, size = 'medium' }: StickerCardProps) {
  const { state, toggleSticker } = useAlbum();
  const status = state.stickers[sticker.id] || 'missing';

  const sizeClasses = {
    small: 'w-20 h-28',
    medium: 'w-28 h-40',
    large: 'w-36 h-52'
  };

  const rarityColors: Record<string, { bg: string; border: string; glow: string }> = {
    common: {
      bg: 'from-green-400 via-green-300 to-green-500',
      border: 'border-green-400',
      glow: 'shadow-green-500/30'
    },
    bronze: {
      bg: 'from-amber-700 via-amber-600 to-amber-800',
      border: 'border-amber-600',
      glow: 'shadow-amber-700/40'
    },
    silver: {
      bg: 'from-gray-400 via-gray-300 to-gray-500',
      border: 'border-gray-400',
      glow: 'shadow-gray-500/40'
    },
    gold: {
      bg: 'from-yellow-600 via-amber-500 to-yellow-700',
      border: 'border-amber-500',
      glow: 'shadow-amber-500/50'
    },
    rare: {
      bg: 'from-blue-500 via-blue-400 to-blue-600',
      border: 'border-blue-400',
      glow: 'shadow-blue-500/30'
    },
    legendary: {
      bg: 'from-purple-600 via-pink-500 to-purple-700',
      border: 'border-pink-400',
      glow: 'shadow-pink-500/40'
    },
    chrome: {
      bg: 'from-gray-300 via-gray-100 to-gray-400',
      border: 'border-gray-300',
      glow: 'shadow-gray-400/30'
    },
    holographic: {
      bg: 'from-cyan-400 via-purple-400 to-pink-400',
      border: 'border-purple-400',
      glow: 'shadow-purple-400/40'
    }
  };

  const colors = rarityColors[sticker.rarity] || rarityColors.common;
  const badgeCode = sticker.teamCode || (sticker.type === 'intro' ? 'FWC' : sticker.type === 'cocacola' ? 'CC' : null);

  const statusStyles: Record<string, string> = {
    missing: 'opacity-70',
    owned: 'ring-2 ring-green-500',
    repeated: 'ring-4 ring-yellow-400 bg-yellow-100'
  };

  const handleClick = () => {
    toggleSticker(sticker.id);
  };

  const renderIcon = () => {
    if (sticker.type === 'extra') return <Sparkles className="w-6 h-6" />;
    if (sticker.type === 'shield') return <Shield className="w-6 h-6" />;
    if (sticker.type === 'group') return <Users className="w-6 h-6" />;
    if (sticker.type === 'intro') return <Star className="w-6 h-6" />;
    if (sticker.type === 'cocacola') return <Trophy className="w-6 h-6" />;
    return <span className="text-3xl">⚽</span>;
  };

  return (
    <div
      className={`
        ${sizeClasses[size]}
        relative rounded-xl bg-gradient-to-br ${colors.bg}
        border-4 ${colors.border} ${statusStyles[status]}
        shadow-xl ${colors.glow}
        cursor-pointer transform transition-all duration-200
        hover:scale-105 hover:shadow-2xl
        flex flex-col items-center justify-between p-2
      `}
      onClick={handleClick}
    >
      <div className={`absolute -top-2 -left-2 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold shadow-lg ${
        badgeCode
          ? 'rounded-lg w-10 h-11 flex flex-col items-center justify-center gap-0'
          : 'rounded-full w-9 h-9 flex items-center justify-center'
      }`}>
        {badgeCode && <span className="text-[9px] font-black leading-none">{badgeCode}</span>}
        <span className={`${badgeCode ? 'text-xs' : 'text-sm'} leading-none`}>{sticker.number}</span>
      </div>

      {sticker.rarity !== 'common' && sticker.type !== 'extra' && (
        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white text-[8px] font-bold px-2 py-0.5 rounded-full shadow-lg">
          {sticker.rarity.toUpperCase()}
        </div>
      )}

      <div className="flex-1 w-full flex items-center justify-center mt-4">
        <div className="w-16 h-16 bg-white/50 rounded-lg flex items-center justify-center backdrop-blur-sm text-gray-700">
          {renderIcon()}
        </div>
      </div>

      {showDetails && (
        <div className="w-full text-center">
          <p className="text-xs font-bold text-gray-800 truncate w-full">
            {sticker.name}
          </p>
          {sticker.position && (
            <p className="text-[10px] text-gray-600 bg-white/50 rounded px-1 mt-0.5">
              {sticker.position}
            </p>
          )}
          {sticker.teamName && (
            <p className="text-[10px] text-gray-600 bg-white/50 rounded px-1 mt-0.5">
              {sticker.teamName}
            </p>
          )}
        </div>
      )}

      <div className={`
        absolute bottom-1 right-1 w-5 h-5 rounded-full flex items-center justify-center
        ${status === 'owned' ? 'bg-green-500' : status === 'repeated' ? 'bg-yellow-500' : 'bg-gray-400'}
      `}>
        {status === 'owned' && <span className="text-white text-[8px]">✓</span>}
        {status === 'repeated' && <span className="text-white text-[8px]">×</span>}
      </div>
    </div>
  );
}
