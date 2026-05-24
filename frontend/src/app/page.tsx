'use client';

import { Music, Heart, Sparkles, Headphones, Mic2, Disc3 } from 'lucide-react';
import SongForm from '@/components/SongForm';

export default function Home() {
  return (
    <main className="flex-1 w-full relative noise">
      {/* ─── Navigation Bar ─── */}
      <nav className="sticky top-0 z-50 glass-strong">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative p-2.5 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl shadow-lg shadow-purple-500/20">
              <Music className="w-5 h-5 text-white" />
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-950 animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight">SongCraft</h1>
              <p className="text-[10px] text-gray-500 font-medium tracking-wider uppercase">AI Music Studio</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-emerald-400 font-medium">AI Online</span>
            </div>
          </div>
        </div>
      </nav>

      {/* ─── Hero Section ─── */}
      <section className="relative overflow-hidden pt-16 pb-12 sm:pt-24 sm:pb-20">
        {/* Ambient Background Orbs */}
        <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-purple-600 rounded-full mix-blend-normal filter blur-[128px] opacity-[0.07] animate-blob" />
        <div className="absolute top-40 right-1/4 w-[400px] h-[400px] bg-pink-600 rounded-full mix-blend-normal filter blur-[128px] opacity-[0.07] animate-blob-delay" />
        <div className="absolute bottom-0 left-1/2 w-[600px] h-[300px] bg-indigo-600 rounded-full mix-blend-normal filter blur-[128px] opacity-[0.05] animate-blob-delay-2" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 sm:space-y-8">
            {/* Badge */}
            <div className="flex justify-center animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/8 border border-purple-500/20 rounded-full backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span className="text-xs text-purple-300 font-semibold tracking-wide">Powered by Gemini AI + DiffRhythm</span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight text-white leading-[1.1]">
              Give the Gift of a
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient_3s_linear_infinite]">
                Custom Song.
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
              Create a personalized, AI-generated song for your loved ones. Share your memories,
              pick a genre, and our AI will write timestamped lyrics and compose a unique track — just for them.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              {[
                { icon: <Mic2 className="w-3.5 h-3.5" />, label: 'AI Lyrics', color: 'text-purple-400' },
                { icon: <Disc3 className="w-3.5 h-3.5" />, label: 'Custom Music', color: 'text-pink-400' },
                { icon: <Headphones className="w-3.5 h-3.5" />, label: 'Studio Quality', color: 'text-indigo-400' },
              ].map((pill) => (
                <div
                  key={pill.label}
                  className="flex items-center gap-2 px-3.5 py-2 bg-slate-800/50 rounded-full border border-slate-700/50 hover:border-slate-600 transition-colors duration-300"
                >
                  <span className={pill.color}>{pill.icon}</span>
                  <span className="text-xs text-gray-300 font-medium">{pill.label}</span>
                </div>
              ))}
            </div>

            {/* Scroll indicator */}
            <div className="pt-8 flex justify-center">
              <a href="#create" className="flex flex-col items-center gap-2 text-gray-500 hover:text-gray-300 transition-colors group">
                <span className="text-xs font-medium tracking-wide">Start Creating</span>
                <div className="w-6 h-10 rounded-full border-2 border-gray-600 group-hover:border-gray-400 transition-colors flex justify-center pt-2">
                  <div className="w-1 h-2.5 bg-gray-500 group-hover:bg-gray-300 rounded-full animate-bounce transition-colors" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Form Section ─── */}
      <section id="create" className="relative py-16 sm:py-24">
        {/* Section gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/5 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Form Header */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800/50 border border-slate-700/50 rounded-full mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
              <span className="text-xs text-gray-400 font-medium">Step 1 of 3</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
              Tell Us About Your Song
            </h2>
            <p className="text-base text-gray-400 max-w-xl mx-auto">
              Fill in the details below and our AI will craft a unique, personalized song
              they&apos;ll never forget.
            </p>
          </div>

          {/* Form Container */}
          <div className="glass rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl shadow-black/20 relative overflow-hidden">
            {/* Top gradient accent */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
            <SongForm />
          </div>
        </div>
      </section>

      {/* ─── How It Works Section ─── */}
      <section className="py-20 sm:py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/30 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
              How It Works
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto">
              From your memories to a finished song in three simple steps.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                step: '01',
                icon: <Heart className="w-6 h-6" />,
                title: 'Share Your Story',
                description: 'Tell us about the special person, your favorite memories, and inside jokes.',
                color: 'from-pink-500 to-rose-500',
                iconBg: 'bg-pink-500/15',
                iconColor: 'text-pink-400',
              },
              {
                step: '02',
                icon: <Sparkles className="w-6 h-6" />,
                title: 'AI Writes Lyrics',
                description: 'Gemini AI crafts emotionally resonant, timestamped lyrics tailored to your story.',
                color: 'from-purple-500 to-violet-500',
                iconBg: 'bg-purple-500/15',
                iconColor: 'text-purple-400',
              },
              {
                step: '03',
                icon: <Music className="w-6 h-6" />,
                title: 'Music Is Born',
                description: 'DiffRhythm generates a professional, full-length song complete with vocals and instruments.',
                color: 'from-indigo-500 to-blue-500',
                iconBg: 'bg-indigo-500/15',
                iconColor: 'text-indigo-400',
              },
            ].map((item, index) => (
              <div
                key={item.step}
                className="group relative p-6 lg:p-8 bg-slate-800/30 border border-slate-700/40 rounded-2xl hover:border-slate-600/60 transition-all duration-500 hover:bg-slate-800/50"
              >
                {/* Step number */}
                <div className="absolute -top-3 -left-1 px-3 py-1 bg-gradient-to-r rounded-full text-xs font-bold text-white shadow-lg"
                  style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }}>
                  <span className={`bg-gradient-to-r ${item.color} bg-clip-text text-transparent font-black`}>
                    {item.step}
                  </span>
                </div>

                {/* Icon */}
                <div className={`p-3 ${item.iconBg} rounded-xl w-fit mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <span className={item.iconColor}>{item.icon}</span>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>

                {/* Connection line (not on last) */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 lg:-right-5 w-8 lg:w-10 h-px bg-gradient-to-r from-slate-600 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-slate-800/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <Music className="w-4 h-4 text-purple-500/50" />
              <span>© 2025 SongCraft. Gift music with meaning.</span>
            </div>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-gray-300 transition-colors">Privacy</a>
              <a href="#" className="hover:text-gray-300 transition-colors">Terms</a>
              <a href="#" className="hover:text-gray-300 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
