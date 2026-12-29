import {
  BarChart3,
  Clock,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';
import { AppMode } from '../types/quiz';
import { TOTAL_QUESTIONS } from '../data/questionBank';

interface WorkspaceHeaderProps {
  mode: AppMode;
  answeredCount: number;
  activeGroupLabel: string;
  activeQuestionNumber: number;
  remainingSeconds: number;
  tryoutSubmitted: boolean;
  isFullscreen: boolean;
  motivation: string;
  onGoHome: () => void;
  onSwitchMode: (mode: AppMode) => void;
  onOpenResults: () => void;
  onRequestReset: () => void;
  onToggleFullscreen: () => void;
}

function formatTimer(totalSec: number): string {
  const safe = Math.max(0, totalSec);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function WorkspaceHeader({
  mode,
  answeredCount,
  activeGroupLabel,
  activeQuestionNumber,
  remainingSeconds,
  tryoutSubmitted,
  isFullscreen,
  motivation,
  onGoHome,
  onSwitchMode,
  onOpenResults,
  onRequestReset,
  onToggleFullscreen,
}: WorkspaceHeaderProps) {
  const progressPct = Math.round((answeredCount / TOTAL_QUESTIONS) * 100);
  const isLowTime = mode === 'tryout' && !tryoutSubmitted && remainingSeconds <= 300;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/85 bg-[#050b19]/92 backdrop-blur-md">
      {/* Main single-row bar */}
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Left: Home & concise brand title */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Kembali ke halaman cover"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold tracking-tight text-white sm:text-[15px]">
              LDBI Gacor Mister Jonas 3
            </h1>
            <p className="hidden truncate text-[11px] text-slate-400 sm:block">
              {activeGroupLabel} · Soal Aktif #{activeQuestionNumber} · {answeredCount}/{TOTAL_QUESTIONS} Terjawab ({progressPct}%)
            </p>
          </div>
        </div>

        {/* Center: Mode switcher (desktop) */}
        <div
          role="group"
          aria-label="Pilih mode pengerjaan"
          className="hidden md:flex items-center rounded-lg border border-slate-800 bg-slate-950/75 p-0.5"
        >
          <button
            type="button"
            onClick={() => onSwitchMode('latihan')}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              mode === 'latihan'
                ? 'bg-cyan-400/20 text-cyan-200'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Mode Latihan
          </button>
          <button
            type="button"
            onClick={() => onSwitchMode('tryout')}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              mode === 'tryout'
                ? 'bg-amber-400/20 text-amber-200'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Mode Try Out
          </button>
        </div>

        {/* Right: Timer (if try out) + primary controls */}
        <div className="flex shrink-0 items-center gap-2">
          {mode === 'tryout' && !tryoutSubmitted && (
            <div
              aria-live="polite"
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${
                isLowTime
                  ? 'border-rose-400/60 bg-rose-500/15 text-rose-200'
                  : 'border-amber-400/40 bg-amber-400/10 text-amber-200'
              }`}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{formatTimer(remainingSeconds)}</span>
            </div>
          )}

          {(mode === 'latihan' || tryoutSubmitted) && (
            <button
              type="button"
              onClick={onOpenResults}
              aria-label="Lihat laporan skor IRT"
              title="Lihat Skor IRT"
              className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-400/20"
            >
              <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Lihat Skor IRT</span>
            </button>
          )}

          <button
            type="button"
            onClick={onRequestReset}
            aria-label="Reset seluruh progres"
            title="Reset Progres"
            className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-amber-400/60 hover:text-amber-200"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">RESET PROGRES</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Masuk layar penuh'}
            title={isFullscreen ? 'Keluar Layar Penuh' : 'Fullscreen'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Slim global progress bar */}
      <div className="h-1 w-full bg-slate-900">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-amber-400 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Subtle header motivation line (desktop/tablet so mobile sticky stays compact) */}
      <div className="hidden sm:block border-t border-slate-800/50 bg-[#071022]/85 px-6 py-1.5 text-center text-[11.5px] font-medium text-sky-200/85">
        {motivation}
      </div>
    </header>
  );
}
