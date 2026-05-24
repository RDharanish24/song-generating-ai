'use client';

import { useEffect, useState } from 'react';
import { getSongById } from '@/lib/api';
import Player from '@/components/Player';
import Lyrics from '@/components/Lyrics';
import type { Song } from '@/lib/types';

export default function SongPage({ params }: { params: { id: string } }) {
  const [song, setSong] = useState<Song | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSong = async () => {
      try {
        const data = await getSongById(params.id);
        setSong(data);
      } catch (err) {
        setError('Failed to load song');
      } finally {
        setLoading(false);
      }
    };

    fetchSong();
  }, [params.id]);

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (error) return <div className="text-center py-12 text-red-500">{error}</div>;
  if (!song) return <div className="text-center py-12">Song not found</div>;

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-white mb-4">{song.title}</h1>
        <p className="text-gray-400 mb-8">For: {song.recipientName}</p>
        
        {song.audioUrl && (
          <div className="mb-8">
            <Player audioUrl={song.audioUrl} />
          </div>
        )}
        
        {song.lyrics && (
          <Lyrics lyrics={song.lyrics} />
        )}
      </div>
    </main>
  );
}
