'use client';

import type { LoadingStage } from '@/types';

interface VinylRecordProps {
  isSpinning: boolean;
  loadingStage: LoadingStage;
  recipientName?: string;
}

export default function VinylRecord({ isSpinning, loadingStage, recipientName }: VinylRecordProps) {
  const stageMessages: Record<LoadingStage, string> = {
    idle: 'Ready to create',
    'writing-lyrics': '✍️ Writing heartfelt lyrics...',
    'sending-to-suno': '🎹 Sending to the studio...',
    'composing-music': '🎵 Composing your song...',
    done: '✨ Your song is ready!',
    error: '❌ Something went wrong',
  };

  return (
    <div className="relative flex flex-col items-center justify-center gap-8">
      {/* Ambient glow behind the record */}
      <div
        className={`absolute inset-0 rounded-full transition-all duration-1000 ${
          isSpinning ? 'opacity-100 blur-3xl scale-110' : 'opacity-0 blur-xl'
        }`}
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)',
        }}
      />

      {/* Record container */}
      <div className="relative">
        {/* Album sleeve */}
        <div
          className={`absolute inset-0 rounded-2xl transition-all duration-700 ${
            isSpinning ? 'translate-x-16 opacity-30 scale-90' : 'translate-x-0 opacity-100'
          }`}
          style={{
            width: '220px',
            height: '220px',
            background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4c1d95 100%)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          }}
        >
          <div className="absolute inset-4 border border-purple-400/20 rounded-lg flex flex-col items-center justify-center gap-2">
            <div className="text-3xl">🎵</div>
            <div className="text-xs font-bold text-purple-300 tracking-widest uppercase">
              SongCraft
            </div>
            <div className="text-[10px] text-purple-400/70 text-center px-4 truncate w-full">
              {recipientName ? `For ${recipientName}` : 'Your Custom Song'}
            </div>
          </div>
        </div>

        {/* Vinyl record disc */}
        <div
          className={`relative w-[220px] h-[220px] rounded-full transition-all duration-700 ${
            isSpinning ? 'animate-spin-slower translate-x-0' : '-translate-x-2'
          }`}
          style={{
            background: 'radial-gradient(circle, #1a1a2e 30%, #0d0d1a 60%, #111 100%)',
            boxShadow: isSpinning
              ? '0 0 60px rgba(139,92,246,0.2), inset 0 0 30px rgba(0,0,0,0.5)'
              : 'inset 0 0 30px rgba(0,0,0,0.5)',
          }}
        >
          {/* Grooves */}
          <div className="absolute inset-0 rounded-full vinyl-grooves" />

          {/* Shine reflection */}
          <div className="absolute inset-0 rounded-full vinyl-shine" />

          {/* Outer rings */}
          <div className="absolute inset-2 rounded-full border border-white/5" />
          <div className="absolute inset-6 rounded-full border border-white/[0.03]" />
          <div className="absolute inset-10 rounded-full border border-white/[0.03]" />

          {/* Center label */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full flex flex-col items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #7c3aed 0%, #db2777 100%)',
              boxShadow: isSpinning ? '0 0 20px rgba(139,92,246,0.5)' : 'none',
            }}
          >
            <div className="text-[10px] font-bold text-white/90 tracking-wider uppercase">
              SongCraft
            </div>
            <div className="w-3 h-3 rounded-full bg-slate-900/60 mt-1 border border-white/10" />
          </div>
        </div>
      </div>

      {/* Status message */}
      <div className={`text-center transition-all duration-500 ${loadingStage !== 'idle' ? 'animate-fade-in' : ''}`}>
        <p className={`text-sm font-medium ${
          loadingStage === 'done'
            ? 'text-emerald-400'
            : loadingStage === 'error'
              ? 'text-red-400'
              : isSpinning
                ? 'text-purple-300'
                : 'text-gray-500'
        }`}>
          {stageMessages[loadingStage]}
        </p>
        {isSpinning && loadingStage !== 'done' && loadingStage !== 'error' && (
          <div className="flex justify-center gap-1 mt-3">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        )}
      </div>
    </div>
  );
}
