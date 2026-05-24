'use client';

import type { GenreOption, SongFormData } from '@/types';

const GENRE_OPTIONS: GenreOption[] = [
  {
    value: 'acoustic-pop',
    label: 'Acoustic Pop',
    emoji: '🎸',
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/30',
    description: 'Warm & heartfelt',
  },
  {
    value: 'lo-fi',
    label: 'Lo-Fi',
    emoji: '☕',
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    description: 'Chill & mellow',
  },
  {
    value: 'upbeat-rock',
    label: 'Upbeat Rock',
    emoji: '⚡',
    color: 'text-rose-400',
    bgColor: 'bg-rose-500/10',
    borderColor: 'border-rose-500/30',
    description: 'Energetic & bold',
  },
  {
    value: 'r&b',
    label: 'R&B',
    emoji: '🍷',
    color: 'text-pink-400',
    bgColor: 'bg-pink-500/10',
    borderColor: 'border-pink-500/30',
    description: 'Smooth & soulful',
  },
  {
    value: 'country',
    label: 'Country',
    emoji: '🤠',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
    description: 'Down-home charm',
  },
];

interface GenreCardsProps {
  value: SongFormData['musicGenre'];
  onChange: (genre: SongFormData['musicGenre']) => void;
  disabled?: boolean;
}

function MiniEqualizer({ color }: { color: string }) {
  return (
    <div className="flex items-end gap-[2px] h-5">
      <div className={`eq-bar animate-eq-1 ${color} w-[3px] rounded-full`} style={{ height: '12px', animation: 'eq 0.8s ease-in-out infinite' }} />
      <div className={`eq-bar animate-eq-2 ${color} w-[3px] rounded-full`} style={{ height: '18px', animation: 'eq 0.6s ease-in-out infinite 0.2s' }} />
      <div className={`eq-bar animate-eq-3 ${color} w-[3px] rounded-full`} style={{ height: '8px', animation: 'eq 0.9s ease-in-out infinite 0.1s' }} />
      <div className={`eq-bar animate-eq-4 ${color} w-[3px] rounded-full`} style={{ height: '15px', animation: 'eq 0.7s ease-in-out infinite 0.3s' }} />
    </div>
  );
}

const BG_MAP: Record<string, string> = {
  'bg-amber-500/10': 'bg-amber-500',
  'bg-purple-500/10': 'bg-purple-500',
  'bg-rose-500/10': 'bg-rose-500',
  'bg-pink-500/10': 'bg-pink-500',
  'bg-emerald-500/10': 'bg-emerald-500',
};

export default function GenreCards({ value, onChange, disabled }: GenreCardsProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-gray-200 tracking-wide">
        Music Genre / Style
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {GENRE_OPTIONS.map((genre) => {
          const isSelected = value === genre.value;
          return (
            <button
              key={genre.value}
              type="button"
              disabled={disabled}
              onClick={() => onChange(genre.value)}
              className={`
                relative group flex flex-col items-center gap-2 p-4 rounded-xl
                border-2 transition-all duration-300 cursor-pointer
                ${isSelected
                  ? `${genre.bgColor} ${genre.borderColor} shadow-lg scale-[1.02]`
                  : 'bg-slate-800/50 border-slate-700/50 hover:border-slate-600 hover:bg-slate-800'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              {/* Selection indicator */}
              {isSelected && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg animate-fade-in">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}

              {/* Emoji */}
              <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                {genre.emoji}
              </span>

              {/* Label */}
              <span className={`text-xs font-bold tracking-wide ${isSelected ? genre.color : 'text-gray-300 group-hover:text-white'}`}>
                {genre.label}
              </span>

              {/* Description */}
              <span className="text-[10px] text-gray-500 font-medium">
                {genre.description}
              </span>

              {/* Mini equalizer when selected */}
              {isSelected && (
                <div className="mt-1 animate-fade-in">
                  <MiniEqualizer color={BG_MAP[genre.bgColor] || 'bg-purple-500'} />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
