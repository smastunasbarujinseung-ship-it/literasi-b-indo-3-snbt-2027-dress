import { useState } from 'react';
import { BookOpen, CheckCircle2, Volume2, XCircle, Zap } from 'lucide-react';
import { QuestionItem } from '../types/quiz';

interface DiscussionPanelProps {
  question: QuestionItem;
  onPlayFormal: () => void;
  onPlayFast: () => void;
  activeNarratorKey: string | null;
}

export function DiscussionPanel({
  question,
  onPlayFormal,
  onPlayFast,
  activeNarratorKey,
}: DiscussionPanelProps) {
  const [tab, setTab] = useState<'formal' | 'cepat'>('formal');

  return (
    <div className="mt-4 rounded-xl border border-slate-700/80 bg-[#070f21]/95 overflow-hidden">
      {/* Tab switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#0b152c] px-4 py-2.5">
        <div
          role="tablist"
          aria-label={`Pendekatan pembahasan soal ${question.number}`}
          className="flex items-center gap-1 rounded-lg bg-slate-950/70 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'formal'}
            onClick={() => setTab('formal')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              tab === 'formal'
                ? 'bg-cyan-400/20 text-cyan-200'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Formal &amp; Mendalam</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'cepat'}
            onClick={() => setTab('cepat')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              tab === 'cepat'
                ? 'bg-amber-400/20 text-amber-200'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cara Cepat / Gacor</span>
          </button>
        </div>

        <button
          type="button"
          onClick={tab === 'formal' ? onPlayFormal : onPlayFast}
          className={`inline-flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
            activeNarratorKey === `${question.number}-${tab}`
              ? 'border-cyan-400/70 bg-cyan-400/15 text-cyan-200'
              : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200'
          }`}
        >
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{tab === 'formal' ? 'Bacakan Formal' : 'Bacakan Trik'}</span>
        </button>
      </div>

      {/* Tab Content */}
      <div className="px-5 py-5 text-sm leading-relaxed text-slate-200">
        {tab === 'formal' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-800/80 pb-3">
              <span className="text-xs font-semibold text-slate-400">Kunci Jawaban:</span>
              <span className="font-mono text-sm font-bold text-emerald-300">
                Opsi {question.correctKey}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-xs text-slate-400">{question.competency}</span>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                1. Identifikasi Inti Persoalan
              </h4>
              <p className="mt-1.5 text-slate-200">{question.formal.coreProblem}</p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                2. Analisis Stimulus Secara Sistematis
              </h4>
              <p className="mt-1.5 whitespace-pre-line text-slate-200">
                {question.formal.stimulusAnalysis}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                3. Penelusuran Informasi Penting
              </h4>
              <ul className="mt-1.5 space-y-1.5 list-disc pl-5 text-slate-200">
                {question.formal.keyFindings.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                4. Analisis Setiap Pilihan Jawaban
              </h4>
              <div className="mt-2.5 divide-y divide-slate-800/80 rounded-xl border border-slate-800 bg-slate-950/40">
                {question.formal.optionAnalyses.map((oa) => (
                  <div
                    key={oa.key}
                    className={`flex items-start gap-3 px-3.5 py-2.5 text-xs leading-relaxed ${
                      oa.verdict === 'benar' ? 'bg-emerald-500/[0.07]' : ''
                    }`}
                  >
                    {oa.verdict === 'benar' ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <span
                        className={`font-mono font-bold ${
                          oa.verdict === 'benar' ? 'text-emerald-300' : 'text-slate-300'
                        }`}
                      >
                        Opsi {oa.key} ({oa.verdict === 'benar' ? 'Benar' : 'Kurang Tepat'})
                      </span>
                      <span className="text-slate-400"> — </span>
                      <span className="text-slate-200">{oa.explanation}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] px-4 py-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                5. Kesimpulan Akhir
              </h4>
              <p className="mt-1 text-slate-100">{question.formal.conclusion}</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border border-amber-400/30 bg-amber-400/[0.07] px-4 py-3">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Trik Utama Mister Jonas
              </p>
              <p className="mt-1.5 text-[15px] font-semibold text-amber-100">
                {question.fast.trick}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                Kata Kunci yang Wajib Dicatat
              </p>
              <p className="mt-1.5 text-slate-200">
                {question.fast.keywords.join(' · ')}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                Informasi Inti Tidak Boleh Terlewat
              </p>
              <p className="mt-1.5 text-slate-200">{question.fast.essentialInfo}</p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                Strategi Eliminasi Cepat
              </p>
              <p className="mt-1.5 text-slate-200">{question.fast.eliminationStrategy}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-slate-800 pt-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  Cara Baca Efisien
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {question.fast.readingEfficiency}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-rose-300">
                  Jebakan Umum yang Dihindari
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {question.fast.commonPitfalls}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
