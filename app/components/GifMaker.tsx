'use client';

import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function GifMaker() {
  const [message, setMessage] = useState('');

  const handleGifUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setMessage('Uploading video for GIF conversion...');

    const fileName = `gifs/${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from('media').upload(fileName, file);

    if (error) {
      setMessage('Upload failed: ' + error.message);
    } else {
      setMessage('Video uploaded! GIF conversion will be added in the next step.');
    }
  };

  return (
    <div>
      <label className="cursor-pointer bg-purple-600 px-6 py-3 rounded-lg inline-block">
        Upload Video to Convert to GIF
        <input type="file" accept="video/*" className="hidden" onChange={handleGifUpload} />
      </label>
      {message && <p className="mt-4 text-emerald-400">{message}</p>}
    </div>
  );
}
