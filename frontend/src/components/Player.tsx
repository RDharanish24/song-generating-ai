'use client';

import { useRef } from 'react';

interface PlayerProps {
  audioUrl: string;
}

export default function Player({ audioUrl }: PlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  return (
    <div className="bg-slate-700 p-4 rounded-lg">
      <audio
        ref={audioRef}
        controls
        className="w-full"
        src={audioUrl}
      >
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}
