import { ArrowRight, Clock, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { AppMode } from '../types/quiz';
import { TOTAL_GROUPS, TOTAL_QUESTIONS, TRYOUT_DURATION_MINUTES } from '../data/questionBank';
import { COVER_MOTIVATION } from '../data/motivations';

interface CoverPageProps {
  answeredCount: number;
  savedMode: AppMode;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onStartMode: (mode: AppMode) => void;
  onRequestReset: () => void;
}

const PARTICLES = [
  { left: '8%', top: '76%', size: 3, duration: '11s', delay: '0s', color: '#22d3ee' },
  { left: '19%', top: '62%', size: 4, duration: '14s', delay: '1.8s', color: '#3b82f6' },
  { left: '34%', top: '84%', size: 3, duration: '12s', delay: '3.2s', color: '#f5b942' },
  { left: '52%', top: '72%', size: 3, duration: '15s', delay: '0.9s', color: '#22d3ee' },
  { left: '67%', top: '88%', size: 4, duration: '13s', delay: '2.4s', color: '#8b5cf6' },
  { left: '81%', top: '68%', size: 3, duration: '10.5s', delay: '4.1s', color: '#f5b942' },
  { left: '91%', top: '80%', size: 3, duration: '12.8s', delay: '1.2s', color: '#22d3ee' },
  { left: '43%', top: '52%', size: 2.5, duration: '16s', delay: '5s', color: '#3b82f6' },
];

export function CoverPage({
  answeredCount,
  savedMode,
  isFullscreen,
  onToggleFullscreen,
  onStartMode,
  onRequestReset,
}: CoverPageProps) {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col justify-between bg-[#050a16]">
      {/* Ambient digital light orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          className="cover-orb absolute -top-28 -left-24 h-[460px] w-[460px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.22), transparent 70%)' }}
        />
        <div
          className="cover-orb absolute top-1/4 -right-24 h-[520px] w-[520px] rounded-full blur-[130px]"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.24), transparent 70%)',
            animationDelay: '3s',
          }}
        />
        <div
          className="cover-orb absolute -bottom-32 left-1/3 h-[420px] w-[420px] rounded-full blur-[120px]"
          style={{
            background: 'radial-gradient(circle, rgba(245,185,66,0.12), transparent 70%)',
            animationDelay: '6s',
          }}
        />

        {/* Subtle flowing light wave lines */}
        <svg
          className="absolute inset-x-0 bottom-0 h-[42vh] w-full opacity-25"
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="coverWaveA" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
              <stop offset="40%" stopColor="#22d3ee" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#3b82f6" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#f5b942" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="coverWaveB" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,210 C240,120 480,290 760,200 C1040,110 1240,240 1440,165"
            fill="none"
            stroke="url(#coverWaveA)"
            strokeWidth="1.5"
          />
          <path
            d="M0,255 C300,175 560,320 880,225 C1140,150 1300,260 1440,215"
            fill="none"
            stroke="url(#coverWaveB)"
            strokeWidth="1.2"
          />
          <path
            d="M0,305 C280,250 610,340 940,265 C1180,215 1320,295 1440,265"
            fill="none"
            stroke="url(#coverWaveA)"
            strokeWidth="1"
            opacity="0.55"
          />
        </svg>

        {/* Subtle drifting particles */}
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="cover-particle absolute rounded-full"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              animationDuration: p.duration,
              animationDelay: p.delay,
              boxShadow: `0 0 10px ${p.color}`,
            }}
          />
        ))}
      </div>

      {/* Top minimal bar */}
      <header className="relative z-10 w-full border-b border-slate-800/70 bg-[#050a16]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="text-sm font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            By Mister Jonas
          </div>
          <p className="hidden text-center text-xs text-slate-300/90 lg:block">
            {COVER_MOTIVATION.header}
          </p>
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Aktifkan layar penuh'}
            className="inline-flex min-h-[38px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-700/80 bg-slate-900/60 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-white"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isFullscreen ? 'Keluar Layar Penuh' : 'Fullscreen'}</span>
          </button>
        </div>
      </header>

      {/* Main split hero */}
      <main className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-14">
        {/* Left copy & primary action */}
        <div className="lg:col-span-7">
          <p className="text-sm font-semibold tracking-wide text-amber-300/95">
            Latihan Intensif &amp; Try Out UTBK-SNBT 2027
          </p>

          <h1
            className="mt-4 font-extrabold tracking-tight text-white"
            style={{
              fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)',
              lineHeight: 1.08,
              textWrap: 'balance',
            }}
          >
            Literasi Dalam Bahasa Indonesia{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-amber-300 bg-clip-text text-transparent">
              Gacor Mister Jonas 3
            </span>
          </h1>

          <p className="mt-5 max-w-xl font-serif text-lg italic leading-relaxed text-slate-200/95 sm:text-xl">
            &ldquo;Literasi Bukan Sekadar Membaca, tetapi Seni Menaklukkan Makna!&rdquo;
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-300">
            <span className="font-mono tabular-nums text-cyan-200">{TOTAL_QUESTIONS} Soal HOTS</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono tabular-nums">{TOTAL_GROUPS} Teks Bacaan</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono tabular-nums">{String(TRYOUT_DURATION_MINUTES).replace('.', ',')} Menit Try Out</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono tabular-nums text-amber-200">Estimasi IRT 200–800</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onStartMode('latihan')}
              className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-3.5 text-sm font-extrabold tracking-wide text-slate-950 shadow-[0_0_28px_-6px_rgba(34,211,238,0.6)] transition-transform duration-150 hover:scale-[1.02] hover:from-cyan-300 hover:to-blue-400 active:scale-[0.99]"
            >
              <span>MULAI LATIHAN</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onStartMode('tryout')}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-amber-300/45 bg-slate-900/75 px-6 py-3.5 text-sm font-bold tracking-wide text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-400/10"
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>MODE TRY OUT</span>
            </button>
          </div>

          {answeredCount > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <span className="font-mono tabular-nums">
                Progres tersimpan: <strong className="text-cyan-300">{answeredCount}/{TOTAL_QUESTIONS}</strong> soal ({savedMode === 'tryout' ? 'Mode Try Out' : 'Mode Latihan'})
              </span>
              <button
                type="button"
                onClick={onRequestReset}
                className="inline-flex items-center gap-1.5 font-semibold text-amber-300 underline decoration-amber-400/40 underline-offset-4 transition-colors hover:text-amber-200"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Progres
              </button>
            </div>
          )}

          {/* Concise capability strip — pure editorial text separated by subtle borders */}
          <div className="mt-10 grid grid-cols-1 gap-5 border-t border-slate-800/90 pt-6 sm:grid-cols-3">
            <div>
              <p className="text-sm font-bold text-white">Pembahasan Ganda</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Uraian formal mendalam dan strategi cepat eliminasi di seluruh 30 soal.
              </p>
            </div>
            <div>
              <p className="text-sm font-bold text-white">Narator Interaktif</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Pembaca suara bahasa Indonesia dengan pengatur tempo lambat, normal, dan cepat.
              </p>
            </div>
            <div>
              <p className="text-sm font-bold text-white">Skor IRT 2PL</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Estimasi kemampuan skala latihan 200–800 beserta analisis per kelompok teks.
              </p>
            </div>
          </div>
        </div>

        {/* Right geometric digital literacy illustration (custom crisp vector artwork) */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[440px]">
            <svg
              viewBox="0 0 460 460"
              className="w-full h-auto drop-shadow-[0_24px_55px_rgba(2,12,34,0.8)]"
              role="img"
              aria-label="Ilustrasi digital buku terbuka, aksara, dan jaringan penalaran literasi"
            >
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#f5b942" stopOpacity="0.85" />
                </linearGradient>
                <linearGradient id="bookLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#122752" />
                  <stop offset="100%" stopColor="#09142b" />
                </linearGradient>
                <linearGradient id="bookRight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#162e5e" />
                  <stop offset="100%" stopColor="#0a1630" />
                </linearGradient>
                <linearGradient id="goldAccent" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f5b942" />
                  <stop offset="100%" stopColor="#fde68a" />
                </linearGradient>
                <radialGradient id="coreGlow" cx="50%" cy="46%" r="48%">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
                  <stop offset="55%" stopColor="#3b82f6" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#050a16" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="230" cy="230" r="205" fill="url(#coreGlow)" />
              <circle
                cx="230"
                cy="230"
                r="186"
                fill="none"
                stroke="url(#ringGrad)"
                strokeWidth="1.2"
                strokeDasharray="6 10"
                opacity="0.55"
              />
              <circle
                cx="230"
                cy="230"
                r="146"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="1"
                opacity="0.3"
              />

              {/* Subtle reasoning constellation arcs */}
              <path
                d="M115 170 Q230 85 345 170"
                fill="none"
                stroke="#22d3ee"
                strokeWidth="1.25"
                opacity="0.55"
              />
              <path
                d="M145 142 Q230 100 315 142"
                fill="none"
                stroke="#f5b942"
                strokeWidth="1"
                strokeDasharray="4 6"
                opacity="0.7"
              />

              {/* Stylized floating typography glyphs */}
              <text
                x="110"
                y="148"
                fill="#67e8f9"
                fontFamily="Source Serif 4, Georgia, serif"
                fontWeight="700"
                fontSize="28"
                opacity="0.88"
              >
                Aa
              </text>
              <text
                x="325"
                y="146"
                fill="#fde68a"
                fontFamily="Source Serif 4, Georgia, serif"
                fontWeight="700"
                fontSize="26"
                opacity="0.86"
              >
                &ldquo;?&rdquo;
              </text>
              <text
                x="212"
                y="96"
                fill="#93c5fd"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="600"
                fontSize="15"
                opacity="0.9"
              >
                HOTS
              </text>

              {/* Glowing logic nodes */}
              <circle cx="115" cy="170" r="4.5" fill="#22d3ee" />
              <circle cx="230" cy="112" r="5" fill="#f5b942" />
              <circle cx="345" cy="170" r="4.5" fill="#3b82f6" />

              {/* Open stylized digital book */}
              <g transform="translate(0, 14)">
                {/* Book cover shadow base */}
                <path
                  d="M72 288 L230 336 L388 288 L372 308 L230 352 L88 308 Z"
                  fill="#020612"
                  opacity="0.85"
                />
                {/* Spine bar */}
                <rect x="223" y="216" width="14" height="122" rx="4" fill="#1d4ed8" opacity="0.85" />
                {/* Left page */}
                <path
                  d="M84 202 C142 184 188 190 227 216 L227 328 C184 305 138 298 84 304 Z"
                  fill="url(#bookLeft)"
                  stroke="#38bdf8"
                  strokeOpacity="0.65"
                  strokeWidth="1.6"
                />
                {/* Right page */}
                <path
                  d="M376 202 C318 184 272 190 233 216 L233 328 C276 305 322 298 376 304 Z"
                  fill="url(#bookRight)"
                  stroke="#38bdf8"
                  strokeOpacity="0.65"
                  strokeWidth="1.6"
                />
                {/* Clean editorial text lines on left page */}
                <line x1="112" y1="226" x2="206" y2="233" stroke="#67e8f9" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
                <line x1="112" y1="244" x2="206" y2="250" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
                <line x1="112" y1="258" x2="196" y2="263" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
                <line x1="112" y1="272" x2="202" y2="278" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" opacity="0.4" />
                <line x1="112" y1="286" x2="176" y2="290" stroke="#f5b942" strokeWidth="2" strokeLinecap="round" opacity="0.75" />

                {/* Reasoning bar / chart motif on right page */}
                <line x1="256" y1="230" x2="346" y2="223" stroke="#fde68a" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
                <line x1="256" y1="248" x2="346" y2="242" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
                <line x1="256" y1="262" x2="334" y2="257" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
                {/* Highlighted option check emblem */}
                <rect x="256" y="274" width="84" height="22" rx="6" fill="#0ea5e9" fillOpacity="0.18" stroke="#22d3ee" strokeWidth="1.1" />
                <path d="M266 285 L271 290 L280 280" fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="288" y1="285" x2="328" y2="283" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
              </g>

              {/* Central light bookmark beam */}
              <path
                d="M230 120 L230 226"
                stroke="url(#goldAccent)"
                strokeWidth="2"
                strokeDasharray="3 5"
                opacity="0.75"
              />
              <circle cx="230" cy="226" r="4" fill="#fde68a" />

              {/* Bottom caption inside frame */}
              <text
                x="230"
                y="398"
                textAnchor="middle"
                fill="#cbd5e1"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="12"
                letterSpacing="2"
              >
                SNBT 2027 · 30 SOAL · SKALA 200–800
              </text>
            </svg>
          </div>
        </div>
      </main>

      {/* Footer motivation */}
      <footer className="relative z-10 border-t border-slate-800/70 bg-[#050a16]/70 px-5 py-3.5 text-center text-xs text-slate-400">
        {COVER_MOTIVATION.footer}
      </footer>
    </div>
  );
}
