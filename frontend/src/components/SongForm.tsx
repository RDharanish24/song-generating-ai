'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Music, User, PartyPopper, MessageSquare } from 'lucide-react';

export default function SongForm() {
  const router = useRouter();
  
  // Form State
  const [formData, setFormData] = useState({
    recipientName: '',
    occasion: 'Birthday',
    genre: 'Acoustic Pop',
    details: '',
  });

  // UI State
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [error, setError] = useState('');

  // Helper to pause execution during polling
  const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Guard clause: Prevent double submissions
    if (isLoading) return;

    setIsLoading(true);
    setError('');

    try {
      // 1. Generate Lyrics
      setLoadingMessage('Writing Lyrics...');
      const lyricsRes = await fetch('/api/generate-lyrics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      const lyricsData = await lyricsRes.json();
      if (!lyricsRes.ok) throw new Error(lyricsData.error || 'Failed to generate lyrics');
      
      const lyrics = lyricsData.lyrics;

      // 2. Initiate Music Generation (Suno)
      setLoadingMessage('Composing Music (This takes 1-2 minutes)...');
      const songRes = await fetch('/api/generate-song', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lyrics, genre: formData.genre }),
      });
      
      const songData = await songRes.json();
      if (!songRes.ok) throw new Error(songData.error || 'Failed to start music generation');
      
      const taskId = songData.task_id;

      // 3. Poll for Status every 5 seconds
      let status = 'pending';
      let audioUrl = '';
      
      while (status !== 'completed') {
        await delay(5000); // Wait 5 seconds before checking again
        
        const statusRes = await fetch(`/api/song-status?task_id=${taskId}`);
        const statusData = await statusRes.json();
        
        status = statusData.status;
        
        if (status === 'completed') {
          audioUrl = statusData.audio_url;
        } else if (status === 'failed') {
          throw new Error('Music generation failed at the provider.');
        }
      }

      // 4. Save to Database
      setLoadingMessage('Saving your song...');
      const saveRes = await fetch('/api/save-song', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, lyrics, audio_url: audioUrl }),
      });
      
      const saveData = await saveRes.json();
      if (!saveRes.ok) throw new Error(saveData.error || 'Failed to save song');

      // 5. Redirect to the shareable player page
      router.push(`/song/${saveData.id}`);

    } catch (err: any) {
      console.error('Workflow Error:', err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full max-w-xl p-8 mx-auto mt-10 bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl text-gray-100">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Give the Gift of a Song
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          AI will write, compose, and sing a custom track based on your details.
        </p>
      </div>

      {error && (
        <div className="p-4 mb-6 text-sm text-red-200 bg-red-900/50 border border-red-800 rounded-lg">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Recipient Name */}
        <div>
          <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-300">
            <User size={16} /> Recipient's Name
          </label>
          <input
            type="text"
            name="recipientName"
            required
            value={formData.recipientName}
            onChange={handleChange}
            placeholder="e.g., Dharanish"
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all placeholder-gray-500"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Occasion */}
          <div>
            <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-300">
              <PartyPopper size={16} /> Occasion
            </label>
            <select
              name="occasion"
              value={formData.occasion}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none transition-all appearance-none"
            >
              <option value="Birthday">Birthday</option>
              <option value="Anniversary">Anniversary</option>
              <option value="Apology">Apology</option>
              <option value="Just Because">Just Because</option>
              <option value="Hackathon Victory">Hackathon Victory</option>
            </select>
          </div>

          {/* Genre */}
          <div>
            <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-300">
              <Music size={16} /> Genre
            </label>
            <select
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none transition-all appearance-none"
            >
              <option value="Acoustic Pop">Acoustic Pop</option>
              <option value="Lo-Fi Chill">Lo-Fi Chill</option>
              <option value="Upbeat Rock">Upbeat Rock</option>
              <option value="Country">Country</option>
              <option value="R&B">R&B</option>
            </select>
          </div>
        </div>

        {/* Details */}
        <div>
          <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-300">
            <MessageSquare size={16} /> Memories & Inside Jokes
          </label>
          <textarea
            name="details"
            required
            rows={4}
            value={formData.details}
            onChange={handleChange}
            placeholder="Mention 2-3 specific memories. (e.g., We won the Smart India Hackathon together, we love eating at Anandhas, always debugging code until 3 AM...)"
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-none placeholder-gray-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="relative flex items-center justify-center w-full px-8 py-4 font-bold text-white transition-all bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl hover:from-purple-500 hover:to-blue-500 focus:ring-4 focus:ring-purple-500/30 disabled:opacity-70 disabled:cursor-not-allowed group"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-3 animate-spin" />
              {loadingMessage}
            </>
          ) : (
            'Generate Custom Song'
          )}
        </button>
      </form>
    </div>
  );
}