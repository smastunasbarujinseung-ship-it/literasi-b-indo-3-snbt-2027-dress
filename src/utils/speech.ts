import { NarratorSpeed, QuestionItem, StimulusGroup } from '../types/quiz';

export const SPEED_RATE_MAP: Record<NarratorSpeed, number> = {
  lambat: 0.82,
  normal: 1.0,
  cepat: 1.28,
};

export interface SpeechSegment {
  text: string;
  lang: 'id-ID' | 'en-US';
}

export function stripHighlightMarkers(text: string): string {
  return text.replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1').trim();
}

/**
 * Lightweight Indonesian vs English heuristic to ensure Indonesian prose is never
 * misclassified as English when selecting Web Speech API voices.
 */
export function detectTextLang(text: string, hint?: 'id' | 'en'): 'id-ID' | 'en-US' {
  if (hint === 'en') return 'en-US';
  if (hint === 'id') return 'id-ID';

  const normalized = text.toLowerCase();
  const idMarkers = [
    'yang', 'dan', 'tidak', 'adalah', 'dalam', 'untuk', 'pada', 'dengan',
    'dari', 'atau', 'sebagai', 'bahwa', 'dapat', 'karena', 'oleh', 'secara',
    'tersebut', 'bacaan', 'paragraf', 'penulis', 'pernyataan', 'pilihan',
  ];
  const enMarkers = [
    'the', 'and', 'which', 'that', 'with', 'from', 'would', 'their', 'because',
    'about', 'between', 'through', 'according', 'passage', 'author', 'however',
    'therefore', 'should', 'could', 'these', 'those', 'into',
  ];

  const words = normalized.split(/[^a-zA-Z]+/).filter(Boolean);
  let idScore = 0;
  let enScore = 0;
  for (const w of words) {
    if (idMarkers.includes(w)) idScore += 1;
    if (enMarkers.includes(w)) enScore += 1;
  }

  return enScore > idScore * 1.4 && enScore >= 3 ? 'en-US' : 'id-ID';
}

/**
 * Splits long text on sentence boundaries so SpeechSynthesis plays smoothly
 * without skipping paragraphs or stopping after Chromium's ~15s buffer limit.
 */
export function splitIntoSpeechChunks(text: string, maxLen = 220): string[] {
  const cleaned = stripHighlightMarkers(text).replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const sentences = cleaned.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [cleaned];
  const chunks: string[] = [];
  let buffer = '';

  for (const rawSentence of sentences) {
    const sentence = rawSentence.trim();
    if (!sentence) continue;

    if ((buffer + ' ' + sentence).trim().length <= maxLen) {
      buffer = (buffer + ' ' + sentence).trim();
    } else {
      if (buffer) chunks.push(buffer);
      if (sentence.length <= maxLen) {
        buffer = sentence;
      } else {
        // Fallback split on commas or spaces for extraordinarily long sentences
        const parts = sentence.split(/,\s+/);
        let sub = '';
        for (const p of parts) {
          if ((sub + ', ' + p).trim().length <= maxLen) {
            sub = sub ? `${sub}, ${p}` : p;
          } else {
            if (sub) chunks.push(sub);
            sub = p;
          }
        }
        buffer = sub;
      }
    }
  }
  if (buffer) chunks.push(buffer);
  return chunks;
}

export function buildStimulusSegments(group: StimulusGroup): SpeechSegment[] {
  const segments: SpeechSegment[] = [];
  segments.push({
    text: `${group.label}. ${group.title}.`,
    lang: 'id-ID',
  });
  for (const p of group.paragraphs) {
    const lang = detectTextLang(p.text, p.lang);
    for (const chunk of splitIntoSpeechChunks(p.text)) {
      segments.push({ text: chunk, lang });
    }
  }
  return segments;
}

export function buildQuestionSegments(question: QuestionItem): SpeechSegment[] {
  const qLang = detectTextLang(question.stem, question.lang);
  const segments: SpeechSegment[] = [
    { text: `Soal nomor ${question.number}.`, lang: 'id-ID' },
    ...splitIntoSpeechChunks(question.stem).map((text) => ({ text, lang: qLang })),
  ];
  for (const opt of question.options) {
    const optLang = detectTextLang(opt.text, question.lang);
    for (const chunk of splitIntoSpeechChunks(`Pilihan ${opt.key}. ${opt.text}`)) {
      segments.push({ text: chunk, lang: optLang });
    }
  }
  return segments;
}

export function buildFormalSegments(question: QuestionItem): SpeechSegment[] {
  const parts = [
    `Pembahasan formal soal nomor ${question.number}.`,
    `Inti persoalan: ${question.formal.coreProblem}`,
    `Analisis stimulus: ${question.formal.stimulusAnalysis}`,
    `Temuan penting: ${question.formal.keyFindings.join('. ')}`,
    ...question.formal.optionAnalyses.map(
      (oa) => `Opsi ${oa.key} (${oa.verdict === 'benar' ? 'Benar' : 'Kurang tepat'}): ${oa.explanation}`
    ),
    `Kesimpulan akhir: ${question.formal.conclusion}`,
  ];
  const segments: SpeechSegment[] = [];
  for (const part of parts) {
    for (const chunk of splitIntoSpeechChunks(part)) {
      segments.push({ text: chunk, lang: 'id-ID' });
    }
  }
  return segments;
}

export function buildFastSegments(question: QuestionItem): SpeechSegment[] {
  const parts = [
    `Strategi gacor cara cepat soal nomor ${question.number}.`,
    `Trik utama: ${question.fast.trick}`,
    `Kata kunci yang wajib diperhatikan: ${question.fast.keywords.join(', ')}.`,
    `Informasi penting: ${question.fast.essentialInfo}`,
    `Strategi eliminasi: ${question.fast.eliminationStrategy}`,
    `Cara baca efisien: ${question.fast.readingEfficiency}`,
    `Kesalahan umum yang harus dihindari: ${question.fast.commonPitfalls}`,
  ];
  const segments: SpeechSegment[] = [];
  for (const part of parts) {
    for (const chunk of splitIntoSpeechChunks(part)) {
      segments.push({ text: chunk, lang: 'id-ID' });
    }
  }
  return segments;
}

/**
 * Selects the best matching Web Speech voice for the target language.
 * Never returns an English voice for Indonesian text!
 */
export function selectBestVoice(
  voices: SpeechSynthesisVoice[],
  targetLang: 'id-ID' | 'en-US'
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

  if (targetLang === 'id-ID') {
    const exact = voices.find((v) => v.lang.toLowerCase() === 'id-id');
    if (exact) return exact;
    const prefix = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    if (prefix) return prefix;
    const namedId = voices.find((v) => /indonesia|bahasa/i.test(v.name));
    if (namedId) return namedId;
    // Fallback strictly avoids picking an English voice explicitly if none exists;
    // returning null lets the browser use its native lang="id-ID" synthesis engine cleanly.
    return null;
  }

  const exactEn = voices.find((v) => v.lang.toLowerCase() === 'en-us');
  if (exactEn) return exactEn;
  const anyEn = voices.find((v) => v.lang.toLowerCase().startsWith('en'));
  return anyEn ?? null;
}
