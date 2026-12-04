'use client';

import React, { useState } from 'react';
import { Edit, Play } from 'lucide-react';
import PhotoEditor from './components/PhotoEditor';
import VideoTools from './components/VideoTools';

export default function QuantumVault() {
  const [tab, setTab] = useState<'photos' | 'videos' | 'gifs'>('photos');

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-purple-600 rounded-full" />
          <h1 className="text-2xl font-bold tracking-tight">QuantumVault</h1>
          <span className="text-xs px-2 py-0.5 bg-zinc-800 rounded">10 TB • AI Edition</span>
        </div>
        <div className="text-sm text-zinc-400">Cloud Storage Connected</div>
      </header>

      <div className="flex border-b border-zinc-800">
        {[
          { id: 'photos', label: 'Photos', icon: Edit },
          { id: 'videos', label: 'Videos', icon: Play },
          { id: 'gifs', label: 'GIF Maker', icon: Play },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as any)}
            className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 ${tab === t.id ? 'border-purple-500 text-white' : 'border-transparent text-zinc-400'}`}
          >
            <t.icon size={16} /> {t.label}
          </button>
        ))}
      </div>

      <div className="p-8 max-w-5xl mx-auto">
        {tab === 'photos' && <PhotoEditor />}
        {tab === 'videos' && <VideoTools />}
        {tab === 'gifs' && (
          <div className="text-zinc-400">
            GIF Maker coming in the next step. You can upload videos above and we’ll convert them.
          </div>
        )}
      </div>
    </div>
  );
}
