'use client';

import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function PhotoEditor() {
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show preview
    const reader = new FileReader();
    reader.onload = (ev) => setPreview(ev.target?.result as string);
    reader.readAsDataURL(file);

    // Upload to Supabase
    setUploading(true);
    const fileName = `photos/${Date.now()}-${file.name}`;

    const { error } = await supabase.storage.from('media').upload(fileName, file);

    if (error) {
      setMessage('Upload failed: ' + error.message);
    } else {
      setMessage('Photo uploaded to cloud!');
    }
    setUploading(false);
  };

  return (
    <div className="space-y-4">
      <input type="file" accept="image/*" onChange={handleFile} />
      
      {preview && (
        <img src={preview} alt="Preview" className="max-w-md rounded border border-zinc-700" />
      )}
      
      {uploading && <p className="text-purple-400">Uploading to cloud...</p>}
      {message && <p className="text-emerald-400">{message}</p>}
      
      <p className="text-sm text-zinc-400">Basic photo upload working. Advanced editing coming next.</p>
    </div>
  );
}app/components/AiEnhance.tsx'use client';

import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function PhotoEditor() {
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [enhanced, setEnhanced] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => setPreview(ev.target?.result as string);
    reader.readAsDataURL(file);

    setUploading(true);
    const fileName = `photos/${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from('media').upload(fileName, file);

    if (error) {
      setMessage('Upload failed: ' + error.message);
    } else {
      setMessage('Photo uploaded to cloud!');
    }
    setUploading(false);
  };

  // Basic AI-style enhancement (auto contrast, brightness, sharpness simulation)
  const aiEnhance = () => {
    if (!preview) return;
    
    const img = new Image();
    img.src = preview;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d')!;
      
      ctx.filter = 'contrast(1.15) brightness(1.08) saturate(1.2) sharpness(1.1)';
      ctx.drawImage(img, 0, 0);
      
      setPreview(canvas.toDataURL('image/jpeg', 0.95));
      setEnhanced(true);
      setMessage('AI Enhancement applied! (Auto contrast, brightness & saturation)');
    };
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <input type="file" accept="image/*" onChange={handleFile} />
        {preview && (
          <button 
            onClick={aiEnhance} 
            className="px-4 py-2 bg-emerald-600 rounded hover:bg-emerald-700"
          >
            AI Enhance Photo
          </button>
        )}
      </div>

      {preview && (
        <img src={preview} alt="Preview" className="max-w-md rounded border border-zinc-700" />
      )}
      
      {uploading && <p className="text-purple-400">Uploading to cloud...</p>}
      {message && <p className="text-emerald-400">{message}</p>}
      {enhanced && <p className="text-xs text-zinc-400">Enhancement applied — you can download or upload again</p>}
    </div>
  );
}
