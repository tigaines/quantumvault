'use client';

import React, { useState } from 'react';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { toBlobURL } from '@ffmpeg/util';
import { supabase } from '../../lib/supabase';

export default function VideoTools() {
  const [message, setMessage] = useState('');
  const [processing, setProcessing] = useState(false);

  const loadFFmpeg = async () => {
    const ffmpeg = new FFmpeg();
    const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';
    await ffmpeg.load({
      coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
    });
    return ffmpeg;
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setProcessing(true);
    setMessage('Uploading to cloud...');

    // Upload original video to Supabase
    const fileName = `videos/${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from('media').upload(fileName, file);

    if (error) {
      setMessage('Upload failed: ' + error.message);
      setProcessing(false);
      return;
    }

    setMessage('Video uploaded! Processing with FFmpeg...');

    try {
      const ffmpeg = await loadFFmpeg();
      const videoData = new Uint8Array(await file.arrayBuffer());
      await ffmpeg.writeFile('input.mp4', videoData);

      // Example: Trim first 10 seconds + convert to GIF
      await ffmpeg.exec(['-i', 'input.mp4', '-t', '10', '-vf', 'fps=10,scale=480:-1', 'output.gif']);

      const data = await ffmpeg.readFile('output.gif');
      const gifBlob = new Blob([data], { type: 'image/gif' });

      // Upload GIF to Supabase
      const gifName = `gifs/${Date.now()}-trimmed.gif`;
      await supabase.storage.from('media').upload(gifName, gifBlob);

      setMessage('✅ GIF created and uploaded to cloud!');
    } catch (err: any) {
      setMessage('Processing error: ' + err.message);
    }

    setProcessing(false);
  };

  return (
    <div>
      <label className="cursor-pointer bg-purple-600 px-6 py-3 rounded-lg inline-block">
        Upload Video → Auto Create GIF (FFmpeg)
        <input type="file" accept="video/*" className="hidden" onChange={handleVideoUpload} />
      </label>

      {processing && <p className="mt-4 text-purple-400">Processing...</p>}
      {message && <p className="mt-4 text-emerald-400">{message}</p>}
    </div>
  );
}
