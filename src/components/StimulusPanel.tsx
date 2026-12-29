import { Volume2 } from 'lucide-react';
import { StimulusGroup } from '../types/quiz';
import { RichText } from './RichText';

interface StimulusPanelProps {
  group: StimulusGroup;
  fontSizeScale: 0 | 1 | 2;
  onFontSizeChange: (scale: 0 | 1 | 2) => void;
  onPlayNarrator: () => void;
  isNarrating: boolean;
}

const FONT_SIZE_CLASSES: Record<0 | 1 | 2, string> = {
  0: 'text-[15px]',
  1: 'text-[16.5px]',
  2: 'text-[18.5px]',
};

export function StimulusPanel({
  group,
  fontSizeScale,
  onFontSizeChange,
  onPlayNarrator,
  isNarrating,
}: StimulusPanelProps) {
  return (
    <article className="rounded-2xl border border-slate-800/90 bg-[#0a1328]/92 shadow-[0_14px_40px_rgba(2,8,24,0.45)] overflow-hidden">
      {/* Passage header */}
      <div className="border-b border-slate-800/80 px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="font-mono font-semibold text-cyan-300">{group.label}</span>
            <span aria-hidden="true">·</span>
            <span>Soal {group.questionRange[0]}–{group.questionRange[1]}</span>
            <span aria-hidden="true">·</span>
            <span>{group.domain}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Font size selector */}
            <div
              role="group"
              aria-label="Ukuran huruf bacaan"
              className="flex items-center rounded-lg border border-slate-700/80 bg-slate-950/60 p-0.5"
            >
              {([0, 1, 2] as const).map((scale) => (
                <button
                  key={scale}
                  type="button"
                  onClick={() => onFontSizeChange(scale)}
                  aria-label={
                    scale === 0 ? 'Ukuran huruf kecil' : scale === 1 ? 'Ukuran huruf normal' : 'Ukuran huruf besar'
                  }
                  className={`min-w-[30px] rounded-md px-2 py-1 font-serif font-semibold transition-colors ${
                    fontSizeScale === scale
                      ? 'bg-slate-700/90 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  } ${scale === 0 ? 'text-[11px]' : scale === 1 ? 'text-xs' : 'text-sm'}`}
                >
                  A
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onPlayNarrator}
              className={`inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                isNarrating
                  ? 'border-cyan-400/70 bg-cyan-400/15 text-cyan-200'
                  : 'border-slate-700 bg-slate-900/70 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200'
              }`}
            >
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Bacakan Teks</span>
            </button>
          </div>
        </div>

        <h2 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-[22px]">
          {group.title}
        </h2>

        {group.boldNote && (
          <p className="mt-2 text-xs font-medium text-amber-200/90">
            Catatan: {group.boldNote}
          </p>
        )}
      </div>

      {/* Long-form prose reading body */}
      <div className="px-5 py-6 sm:px-7 sm:py-7">
        <div
          className={`reading-prose max-w-[68ch] text-slate-100/95 ${FONT_SIZE_CLASSES[fontSizeScale]}`}
        >
          {group.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-left">
              <span className="mr-2 select-none font-mono text-[11px] font-medium text-slate-500 tabular-nums align-middle">
                [{index + 1}]
              </span>
              <RichText text={paragraph.text} />
            </p>
          ))}
        </div>

        <p className="mt-6 border-t border-slate-800/70 pt-3.5 text-xs italic text-slate-400">
          {group.sourceNote}
        </p>
      </div>
    </article>
  );
}
