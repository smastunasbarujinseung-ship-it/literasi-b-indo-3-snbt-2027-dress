import {
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flag,
  Lock,
  Volume2,
  XCircle,
} from 'lucide-react';
import { AppMode, ChoiceKey, QuestionItem } from '../types/quiz';
import { DiscussionPanel } from './DiscussionPanel';
import { RichText } from './RichText';

interface QuestionCardProps {
  question: QuestionItem;
  mode: AppMode;
  tryoutSubmitted: boolean;
  isActive: boolean;
  selectedKey?: ChoiceKey;
  isFlagged: boolean;
  discussionOpen: boolean;
  activeNarratorKey: string | null;
  onActivate: () => void;
  onSelectOption: (key: ChoiceKey) => void;
  onToggleFlag: () => void;
  onToggleDiscussion: () => void;
  onPlayQuestion: () => void;
  onPlayFormal: () => void;
  onPlayFast: () => void;
}

export function QuestionCard({
  question,
  mode,
  tryoutSubmitted,
  isActive,
  selectedKey,
  isFlagged,
  discussionOpen,
  activeNarratorKey,
  onActivate,
  onSelectOption,
  onToggleFlag,
  onToggleDiscussion,
  onPlayQuestion,
  onPlayFormal,
  onPlayFast,
}: QuestionCardProps) {
  const canInspectDiscussion = mode === 'latihan' || tryoutSubmitted;
  const showResultFeedback = Boolean(selectedKey) && canInspectDiscussion && discussionOpen;

  return (
    <section
      id={`soal-${question.number}`}
      aria-label={`Soal nomor ${question.number}`}
      onClick={onActivate}
      className="scroll-mt-28 rounded-2xl border border-slate-800/80 bg-[#081022]/85 p-4 sm:p-5 transition-colors hover:border-slate-700"
    >
      {/* Question meta row */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono text-sm font-bold text-cyan-300 tabular-nums">
            Soal {question.number}
          </span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-slate-300">{question.hotsLevel}</span>
          <span aria-hidden="true" className="text-slate-600 hidden sm:inline">·</span>
          <span className="text-slate-400 hidden sm:inline">{question.competency}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFlag();
            }}
            aria-pressed={isFlagged}
            aria-label={
              isFlagged
                ? `Hapus tanda ragu soal ${question.number}`
                : `Tandai ragu-ragu soal ${question.number}`
            }
            className={`inline-flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              isFlagged
                ? 'border-amber-400/70 bg-amber-400/15 text-amber-200'
                : 'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-amber-400/50 hover:text-amber-200'
            }`}
          >
            <Flag className="h-3 w-3" aria-hidden="true" />
            <span>{isFlagged ? 'Ragu' : 'Tandai'}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPlayQuestion();
            }}
            aria-label={`Bacakan soal dan pilihan jawaban nomor ${question.number}`}
            className={`inline-flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              activeNarratorKey === `${question.number}-question`
                ? 'border-cyan-400/70 bg-cyan-400/15 text-cyan-200'
                : 'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200'
            }`}
          >
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Bacakan</span>
          </button>
        </div>
      </div>

      {/* Animated mechanical neon wave outline box strictly framing the question stem */}
      <div
        className={`question-wave-frame ${isActive ? 'question-wave-frame--active' : ''}`}
      >
        <div className="question-wave-inner relative overflow-hidden px-4 pt-4 pb-6 sm:px-5 sm:pt-4.5 sm:pb-6">
          {/* Subtle animated mechanical wave line accent */}
          <svg
            aria-hidden="true"
            className="wave-line-svg pointer-events-none absolute inset-x-0 bottom-0 h-2 w-full opacity-45"
            viewBox="0 0 400 10"
            preserveAspectRatio="none"
          >
            <path
              d="M0,5 Q25,1 50,5 T100,5 T150,5 T200,5 T250,5 T300,5 T350,5 T400,5"
              fill="none"
              stroke="url(#qWaveGrad)"
              strokeWidth="1.4"
            />
            <defs>
              <linearGradient id="qWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="40%" stopColor="#3b82f6" />
                <stop offset="75%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#f5b942" />
              </linearGradient>
            </defs>
          </svg>

          <p className="relative text-[15.5px] font-semibold leading-relaxed text-white sm:text-[16px]">
            <RichText text={question.stem} />
          </p>
        </div>
      </div>

      {/* Multiple-choice options A-E */}
      <div
        className="mt-4 space-y-2.5"
        role="radiogroup"
        aria-label={`Pilihan jawaban soal ${question.number}`}
      >
        {question.options.map((opt) => {
          const isSelected = selectedKey === opt.key;
          const isCorrectKey = opt.key === question.correctKey;

          let stateClasses =
            'border-slate-700/80 bg-[#0b152c]/70 text-slate-200 hover:border-cyan-400/50 hover:bg-[#101f40]';
          let badgeClasses = 'border-slate-600/80 bg-slate-900 text-slate-300';

          if (showResultFeedback && isCorrectKey) {
            stateClasses =
              'border-emerald-400/75 bg-emerald-500/12 text-emerald-50';
            badgeClasses =
              'border-emerald-400 bg-emerald-400 text-slate-950';
          } else if (showResultFeedback && isSelected && !isCorrectKey) {
            stateClasses = 'border-rose-400/70 bg-rose-500/10 text-rose-50';
            badgeClasses = 'border-rose-400 bg-rose-400 text-slate-950';
          } else if (isSelected) {
            stateClasses =
              'border-cyan-400/85 bg-cyan-400/12 text-white shadow-[0_0_0_1px_rgba(34,211,238,0.25)]';
            badgeClasses = 'border-cyan-300 bg-cyan-400 text-slate-950';
          }

          return (
            <button
              key={opt.key}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={(e) => {
                e.stopPropagation();
                onSelectOption(opt.key);
              }}
              className={`flex min-h-[48px] w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-all duration-150 ${stateClasses}`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-bold ${badgeClasses}`}
              >
                {opt.key}
              </span>
              <span className="flex-1 text-sm leading-relaxed">{opt.text}</span>
              {showResultFeedback && isCorrectKey && (
                <span className="mt-0.5 flex shrink-0 items-center gap-1 text-[11px] font-bold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Benar</span>
                </span>
              )}
              {showResultFeedback && isSelected && !isCorrectKey && (
                <span className="mt-0.5 flex shrink-0 items-center gap-1 text-[11px] font-bold text-rose-300">
                  <XCircle className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Kurang tepat</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Discussion trigger button */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-1">
        {canInspectDiscussion ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleDiscussion();
            }}
            aria-expanded={discussionOpen}
            className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-xl border border-cyan-400/45 bg-cyan-400/10 px-4 py-2 text-xs font-bold tracking-wide text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-400/20"
          >
            <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
            <span>{discussionOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}</span>
            {discussionOpen ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        ) : (
          <div className="inline-flex min-h-[38px] items-center gap-2 text-xs text-slate-400">
            <Lock className="h-3.5 w-3.5 text-amber-300/85" aria-hidden="true" />
            <span>Pembahasan terkunci selama Mode Try Out berlangsung.</span>
          </div>
        )}

        {selectedKey && !canInspectDiscussion && (
          <span className="font-mono text-xs font-medium text-cyan-300">
            Jawaban tersimpan: {selectedKey}
          </span>
        )}
      </div>

      {canInspectDiscussion && discussionOpen && (
        <DiscussionPanel
          question={question}
          onPlayFormal={onPlayFormal}
          onPlayFast={onPlayFast}
          activeNarratorKey={activeNarratorKey}
        />
      )}
    </section>
  );
}
