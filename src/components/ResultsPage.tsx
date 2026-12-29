import {
  ArrowLeft,
  CheckCircle2,
  Home,
  Info,
  Maximize2,
  Minimize2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { AppMode, IrtScoreReport } from '../types/quiz';
import { RESULTS_MOTIVATION } from '../data/motivations';

interface ResultsPageProps {
  report: IrtScoreReport;
  mode: AppMode;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onReviewGroup: (groupIndex: number) => void;
  onBackToWorkspace: () => void;
  onGoHome: () => void;
  onRequestReset: () => void;
}

export function ResultsPage({
  report,
  mode,
  isFullscreen,
  onToggleFullscreen,
  onReviewGroup,
  onBackToWorkspace,
  onGoHome,
  onRequestReset,
}: ResultsPageProps) {
  // SVG radial arc calculation for 200–800 score scale
  const normalized = Math.max(0, Math.min(1, (report.score - 200) / 600));
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const arcFraction = 0.72; // 260-degree sweep
  const totalArcLength = circumference * arcFraction;
  const filledLength = totalArcLength * normalized;

  return (
    <div className="flex min-h-screen flex-col bg-[#050a16]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/85 bg-[#050b19]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onGoHome}
              aria-label="Kembali ke cover"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/70 text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
            </button>
            <div>
              <h1 className="text-sm font-bold text-white sm:text-base">
                Laporan Estimasi Skor IRT 2PL
              </h1>
              <p className="text-[11px] text-slate-400">
                Literasi Dalam Bahasa Indonesia Gacor Mister Jonas 3 · {mode === 'tryout' ? 'Mode Try Out' : 'Mode Latihan'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-amber-400/60 hover:text-amber-200"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">RESET PROGRES</span>
            </button>
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Aktifkan layar penuh'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/70 text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <div className="hidden sm:block border-t border-slate-800/50 bg-[#071022]/85 px-6 py-1.5 text-center text-[11.5px] font-medium text-sky-200/85">
          {RESULTS_MOTIVATION.header}
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 space-y-8">
        {/* Top score summary card */}
        <section className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-800 bg-[#091328]/95 p-6 shadow-2xl lg:grid-cols-12 lg:items-center lg:p-8">
          {/* Gauge */}
          <div className="flex flex-col items-center lg:col-span-4">
            <div className="relative h-[220px] w-[220px]">
              <svg viewBox="0 0 210 210" className="h-full w-full">
                <defs>
                  <linearGradient id="scoreArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="55%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#f5b942" />
                  </linearGradient>
                </defs>
                <g transform="rotate(140 105 105)">
                  <circle
                    cx="105"
                    cy="105"
                    r={radius}
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="15"
                    strokeLinecap="round"
                    strokeDasharray={`${totalArcLength} ${circumference}`}
                  />
                  <circle
                    cx="105"
                    cy="105"
                    r={radius}
                    fill="none"
                    stroke="url(#scoreArcGrad)"
                    strokeWidth="15"
                    strokeLinecap="round"
                    strokeDasharray={`${filledLength} ${circumference}`}
                  />
                </g>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                  Estimasi IRT
                </span>
                <span className="mt-1 font-mono text-5xl font-extrabold tracking-tight text-white tabular-nums">
                  {report.score}
                </span>
                <span className="mt-1 font-mono text-[11px] text-slate-400 tabular-nums">
                  Skala 200–800
                </span>
              </div>
            </div>
            <p className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
              θ (theta): {report.theta.toFixed(2)} · SE: ±{report.standardError.toFixed(2)}
            </p>
          </div>

          {/* Diagnostic text & stat strip */}
          <div className="lg:col-span-8">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
              {report.levelLabel}
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Ringkasan Performa Penalaran Literasi
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {report.levelSummary}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-800 pt-5 sm:grid-cols-4">
              <div>
                <p className="text-xs text-slate-400">Jawaban Benar</p>
                <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-2xl font-bold text-emerald-300 tabular-nums">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  {report.correctCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Jawaban Salah</p>
                <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-2xl font-bold text-rose-300 tabular-nums">
                  <XCircle className="h-5 w-5" aria-hidden="true" />
                  {report.wrongCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Belum Dijawab</p>
                <p className="mt-1 font-mono text-2xl font-bold text-amber-200 tabular-nums">
                  {report.unansweredCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Akurasi</p>
                <p className="mt-1 font-mono text-2xl font-bold text-cyan-300 tabular-nums">
                  {report.accuracyPct}%
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBackToWorkspace}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-cyan-300"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Tinjau Soal &amp; Pembahasan</span>
              </button>
              <button
                type="button"
                onClick={onRequestReset}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-amber-400/60 hover:text-amber-200"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Ulangi dari Awal</span>
              </button>
            </div>
          </div>
        </section>

        {/* Honest IRT methodology disclaimer */}
        <section className="flex items-start gap-3 rounded-xl border border-sky-500/30 bg-sky-500/[0.07] px-4 py-3.5 text-xs leading-relaxed text-sky-100">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
          <div>
            <strong>Catatan Metodologi Skor Simulasi:</strong> Angka{' '}
            <span className="font-mono">{report.score}</span> merupakan{' '}
            <strong>estimasi latihan</strong> menggunakan pendekatan model{' '}
            <em>Item Response Theory</em> 2PL (<em>Maximum A Posteriori</em> dengan parameter daya pembeda <em>a</em> dan tingkat kesulitan <em>b</em> yang ditetapkan secara rasional per butir), lalu dipetakan secara linear ke rentang 200–800.{' '}
            <strong>Skor ini bukan skor resmi UTBK-SNBT</strong>.
            {report.isInsufficientForStableIrt && (
              <span className="block mt-1 text-amber-200">
                Karena jumlah soal yang dijawab masih sangat sedikit (&lt; 5 butir), estimasi θ ini bersifat simulasi awal dan akan jauh lebih stabil setelah Anda mengerjakan lebih banyak soal.
              </span>
            )}
          </div>
        </section>

        {/* Per-text breakdown table */}
        <section className="rounded-2xl border border-slate-800 bg-[#091328]/90 overflow-hidden">
          <div className="border-b border-slate-800 px-5 py-4 sm:px-6">
            <h3 className="text-lg font-bold text-white">Analisis Performa per Kelompok Teks</h3>
            <p className="mt-1 text-xs text-slate-400">
              Pilih kelompok teks mana pun untuk langsung meninjau stimulus dan membuka pembahasan ganda.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/40 text-xs font-semibold text-slate-400">
                  <th className="px-5 py-3">Teks &amp; Ranah</th>
                  <th className="px-4 py-3 text-right">Benar</th>
                  <th className="px-4 py-3 text-right">Salah</th>
                  <th className="px-4 py-3 text-right">Kosong</th>
                  <th className="px-4 py-3 text-right">Akurasi</th>
                  <th className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {report.groupBreakdown.map((g, idx) => (
                  <tr key={g.groupId} className="transition-colors hover:bg-slate-900/50">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-white">
                        {g.label} · {g.domain}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">{g.title}</p>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-emerald-300 tabular-nums">
                      {g.correct}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-rose-300 tabular-nums">
                      {g.wrong}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-amber-200 tabular-nums">
                      {g.unanswered}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <div className="hidden sm:block h-1.5 w-16 overflow-hidden rounded-full bg-slate-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-400"
                            style={{ width: `${g.accuracyPct}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs font-semibold text-slate-200 tabular-nums">
                          {g.accuracyPct}%
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => onReviewGroup(idx)}
                        className="whitespace-nowrap rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/20"
                      >
                        Tinjau
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recommendations */}
        <section className="rounded-2xl border border-slate-800 bg-[#091328]/90 p-5 sm:p-6">
          <h3 className="text-lg font-bold text-white">Rekomendasi Peningkatan Kemampuan</h3>
          <ol className="mt-3 space-y-2.5 list-decimal pl-5 text-sm leading-relaxed text-slate-300">
            {report.recommendations.map((rec, i) => (
              <li key={i}>{rec}</li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="border-t border-slate-800/70 bg-[#050a16] px-5 py-4 text-center text-xs text-slate-400">
        {RESULTS_MOTIVATION.footer}
      </footer>
    </div>
  );
}
