import { Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import { NarratorSpeed } from '../types/quiz';

interface NarratorBarProps {
  supported: boolean;
  label: string;
  lang: 'id-ID' | 'en-US';
  status: 'idle' | 'playing' | 'paused';
  speed: NarratorSpeed;
  chunkIndex: number;
  totalChunks: number;
  onPlayResume: () => void;
  onPause: () => void;
  onStop: () => void;
  onRepeat: () => void;
  onSpeedChange: (speed: NarratorSpeed) => void;
}

const SPEED_OPTIONS: Array<{ value: NarratorSpeed; label: string }> = [
  { value: 'lambat', label: 'Lambat' },
  { value: 'normal', label: 'Normal' },
  { value: 'cepat', label: 'Cepat' },
];

export function NarratorBar({
  supported,
  label,
  lang,
  status,
  speed,
  chunkIndex,
  totalChunks,
  onPlayResume,
  onPause,
  onStop,
  onRepeat,
  onSpeedChange,
}: NarratorBarProps) {
  if (!supported) {
    return (
      <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 rounded-xl border border-amber-400/40 bg-[#0f172a]/95 px-4 py-3 text-xs text-amber-200 shadow-2xl backdrop-blur-md">
        Browser ini belum mendukung Web Speech API untuk fitur narator suara. Gunakan Chrome, Edge, atau Safari versi terbaru.
      </div>
    );
  }

  if (status === 'idle' && !label) {
    return null;
  }

  const progressPct = totalChunks > 0 ? Math.min(100, Math.round(((chunkIndex + 1) / totalChunks) * 100)) : 0;

  return (
    <aside
      aria-label="Kontrol narator suara"
      className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 rounded-2xl border border-cyan-400/35 bg-[#091328]/95 px-4 py-3 shadow-[0_12px_40px_rgba(2,8,24,0.85)] backdrop-blur-md"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Track info */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-white">{label || 'Narator Siap'}</p>
            <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-400">
              <span>{lang === 'en-US' ? 'Suara English' : 'Suara Indonesia'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {status === 'playing'
                  ? `Membacakan ${Math.min(chunkIndex + 1, totalChunks)}/${totalChunks}`
                  : status === 'paused'
                    ? `Dijeda (${Math.min(chunkIndex + 1, totalChunks)}/${totalChunks})`
                    : 'Selesai'}
              </span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
          {/* Speed selector */}
          <div
            role="group"
            aria-label="Kecepatan membaca narator"
            className="flex items-center rounded-lg border border-slate-700/80 bg-slate-950/70 p-0.5"
          >
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onSpeedChange(opt.value)}
                className={`whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  speed === opt.value
                    ? 'bg-cyan-400/20 text-cyan-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {status === 'playing' ? (
              <button
                type="button"
                onClick={onPause}
                aria-label="Jeda suara"
                className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-cyan-400 px-3 py-1.5 text-xs font-bold text-slate-950 transition-colors hover:bg-cyan-300"
              >
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onPlayResume}
                aria-label={status === 'paused' ? 'Lanjutkan suara' : 'Putar suara'}
                className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-cyan-400 px-3 py-1.5 text-xs font-bold text-slate-950 transition-colors hover:bg-cyan-300"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{status === 'paused' ? 'Lanjutkan' : 'Putar'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onRepeat}
              aria-label="Ulangi pembacaan dari awal"
              className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Ulangi</span>
            </button>

            <button
              type="button"
              onClick={onStop}
              aria-label="Hentikan narator"
              className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-rose-400/60 hover:text-rose-200"
            >
              <Square className="h-3 w-3" aria-hidden="true" />
              <span className="hidden md:inline">Hentikan</span>
            </button>
          </div>
        </div>
      </div>

      {/* Slim playback progress bar */}
      <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 transition-all duration-200"
          style={{ width: `${status === 'idle' ? 100 : progressPct}%` }}
        />
      </div>
    </aside>
  );
}
