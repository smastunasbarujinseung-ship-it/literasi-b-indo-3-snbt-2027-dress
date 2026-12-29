import { ChevronLeft, ChevronRight, Flag, Send } from 'lucide-react';
import { AppMode, ChoiceKey, StimulusGroup } from '../types/quiz';

interface NavigationPanelProps {
  groups: StimulusGroup[];
  activeGroupIndex: number;
  activeQuestionNumber: number;
  answers: Record<number, ChoiceKey>;
  flagged: Record<number, boolean>;
  mode: AppMode;
  tryoutSubmitted: boolean;
  onSelectGroup: (index: number) => void;
  onJumpToQuestion: (groupIndex: number, questionNumber: number) => void;
  onPrevGroup: () => void;
  onNextGroup: () => void;
  onSwitchMode: (mode: AppMode) => void;
  onFinishTryout: () => void;
}

export function NavigationPanel({
  groups,
  activeGroupIndex,
  activeQuestionNumber,
  answers,
  flagged,
  mode,
  tryoutSubmitted,
  onSelectGroup,
  onJumpToQuestion,
  onPrevGroup,
  onNextGroup,
  onSwitchMode,
  onFinishTryout,
}: NavigationPanelProps) {
  const isFirst = activeGroupIndex === 0;
  const isLast = activeGroupIndex === groups.length - 1;

  return (
    <nav
      aria-label="Navigasi kelompok teks dan nomor soal"
      className="rounded-2xl border border-slate-800/90 bg-[#091328]/85 p-4 sm:p-5"
    >
      {/* Mobile mode toggle */}
      <div className="mb-3 flex md:hidden items-center gap-1 rounded-lg border border-slate-800 bg-slate-950/75 p-0.5">
        <button
          type="button"
          onClick={() => onSwitchMode('latihan')}
          className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold ${
            mode === 'latihan' ? 'bg-cyan-400/20 text-cyan-200' : 'text-slate-400'
          }`}
        >
          Mode Latihan
        </button>
        <button
          type="button"
          onClick={() => onSwitchMode('tryout')}
          className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold ${
            mode === 'tryout' ? 'bg-amber-400/20 text-amber-200' : 'text-slate-400'
          }`}
        >
          Mode Try Out
        </button>
      </div>

      {/* Group selector tabs (Teks 1–6) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {groups.map((g, idx) => {
            const isCurrent = idx === activeGroupIndex;
            const [start, end] = g.questionRange;
            let doneCount = 0;
            for (let n = start; n <= end; n++) {
              if (answers[n]) doneCount += 1;
            }
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => onSelectGroup(idx)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isCurrent
                    ? 'border-cyan-400/80 bg-cyan-400/15 text-white'
                    : 'border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                <span>{g.label}</span>
                <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                  {doneCount}/{end - start + 1}
                </span>
              </button>
            );
          })}
        </div>

        {/* Prev / Next / Submit */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isFirst}
            onClick={onPrevGroup}
            className="inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Teks Sebelumnya</span>
          </button>

          {!isLast ? (
            <button
              type="button"
              onClick={onNextGroup}
              className="inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap rounded-lg bg-cyan-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition-colors hover:bg-cyan-300"
            >
              <span>Teks Berikutnya</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onFinishTryout}
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-amber-400 to-amber-300 px-4 py-1.5 text-xs font-bold text-slate-950 transition-colors hover:from-amber-300 hover:to-amber-200"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{mode === 'tryout' && !tryoutSubmitted ? 'Selesai Ujian' : 'Lihat Laporan IRT'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Compact 1–30 number map */}
      <div className="mt-4 border-t border-slate-800/80 pt-3.5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
          <span className="font-semibold text-slate-300">Peta Nomor Soal (1–30)</span>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm border border-cyan-300 bg-cyan-400/20" />
              Aktif
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500/80" />
              Terjawab
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-400/85" />
              Ragu
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm border border-slate-600 bg-slate-900" />
              Belum
            </span>
          </div>
        </div>

        <div className="grid grid-cols-10 gap-1.5 sm:grid-cols-15">
          {Array.from({ length: 30 }, (_, idx) => {
            const num = idx + 1;
            const gIdx = Math.floor(idx / 5);
            const isAnswered = Boolean(answers[num]);
            const isFlag = Boolean(flagged[num]);
            const isCurrent = num === activeQuestionNumber;

            let classes =
              'border-slate-700/80 bg-slate-950/60 text-slate-400 hover:border-slate-500 hover:text-white';
            if (isFlag) {
              classes =
                'border-amber-400/85 bg-amber-400/20 text-amber-100';
            } else if (isAnswered) {
              classes =
                'border-emerald-400/65 bg-emerald-500/20 text-emerald-100';
            }
            if (isCurrent) {
              classes += ' ring-2 ring-cyan-300 ring-offset-1 ring-offset-[#091328] font-extrabold text-white';
            }

            const statusText = isFlag
              ? 'ditandai ragu-ragu'
              : isAnswered
                ? `sudah dijawab ${answers[num]}`
                : 'belum dijawab';

            return (
              <button
                key={num}
                type="button"
                onClick={() => onJumpToQuestion(gIdx, num)}
                aria-label={`Ke soal nomor ${num}, ${statusText}`}
                className={`relative flex h-8 w-full items-center justify-center rounded-md border font-mono text-[11px] font-semibold tabular-nums transition-colors ${classes}`}
              >
                {num}
                {isFlag && (
                  <Flag
                    className="absolute -top-1 -right-1 h-2.5 w-2.5 text-amber-300"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {mode === 'tryout' && !tryoutSubmitted && (
          <div className="mt-3.5 flex justify-end">
            <button
              type="button"
              onClick={onFinishTryout}
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-amber-400/55 bg-amber-400/12 px-4 py-1.5 text-xs font-bold text-amber-200 transition-colors hover:bg-amber-400/20"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kumpulkan &amp; Selesai Ujian</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
