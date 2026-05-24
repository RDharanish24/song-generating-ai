'use client';

interface LyricsProps {
  lyrics: string;
}

export default function Lyrics({ lyrics }: LyricsProps) {
  return (
    <div className="bg-slate-700 p-6 rounded-lg">
      <h2 className="text-2xl font-bold text-white mb-4">Lyrics</h2>
      <div className="text-gray-300 whitespace-pre-wrap font-mono text-sm leading-relaxed">
        {lyrics}
      </div>
    </div>
  );
}
