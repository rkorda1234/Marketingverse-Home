import React from 'react';
import { Mic, WifiOff } from 'lucide-react';

/**
 * VerseBot Live (voice) is switched off for security.
 *
 * The previous version connected to the Gemini Live API straight from the
 * browser using `import.meta.env.VITE_GEMINI_API_KEY`. Vite copies every
 * `VITE_` variable into the public JavaScript bundle, so the full Gemini key
 * could be read by anyone who opened the site. That is the most likely
 * cause of the Nov 2026 Gemini billing incident.
 *
 * Do NOT bring back a browser-side key. If voice returns, the browser must get
 * a short-lived, single-use Gemini "ephemeral token" from a rate-limited
 * server endpoint (api/), never the API key itself. The old implementation
 * is in git history (see commit e144e1c and earlier).
 */
export const VoiceBot: React.FC = () => (
  <div className="flex flex-col items-center justify-center p-8 bg-neutral-900 text-white rounded-[2.5rem] shadow-2xl border border-neutral-800 h-[600px] relative overflow-hidden">
    <div className="flex flex-col items-center text-center gap-6">
      <div className="w-32 h-32 rounded-full flex items-center justify-center border-4 bg-neutral-800 text-neutral-500 border-neutral-700">
        <WifiOff size={48} />
      </div>
      <h3 className="text-2xl font-bold">VerseBot Live Offline</h3>
      <p className="text-neutral-400 max-w-xs leading-relaxed">
        Voice AI is temporarily unavailable. We'll be back online shortly.
      </p>
      <p className="text-neutral-600 text-sm">ES: La voz IA no está disponible temporalmente.</p>
      <button
        disabled
        className="px-10 py-5 rounded-2xl font-bold text-lg bg-neutral-700 text-neutral-500 cursor-not-allowed flex items-center gap-3"
      >
        <Mic size={24} /> Unavailable
      </button>
    </div>
  </div>
);
