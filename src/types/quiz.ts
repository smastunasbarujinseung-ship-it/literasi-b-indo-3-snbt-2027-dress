export type ChoiceKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type AppMode = 'latihan' | 'tryout';

export type AppView = 'cover' | 'workspace' | 'results';

export type NarratorSpeed = 'lambat' | 'normal' | 'cepat';

export type NarratorSection =
  | 'stimulus'
  | 'question'
  | 'formal'
  | 'cepat';

export interface QuestionOption {
  key: ChoiceKey;
  text: string;
}

export interface OptionAnalysis {
  key: ChoiceKey;
  verdict: 'benar' | 'salah';
  explanation: string;
}

export interface FormalDiscussion {
  coreProblem: string;
  stimulusAnalysis: string;
  keyFindings: string[];
  optionAnalyses: OptionAnalysis[];
  conclusion: string;
}

export interface FastStrategy {
  trick: string;
  keywords: string[];
  essentialInfo: string;
  eliminationStrategy: string;
  readingEfficiency: string;
  commonPitfalls: string;
}

export interface QuestionItem {
  number: number; // 1–30 exact PDF order
  groupId: number; // 1–6
  competency: string;
  hotsLevel: 'C4 Analisis' | 'C5 Evaluasi' | 'C6 Sintesis';
  lang?: 'id' | 'en';
  stem: string;
  options: QuestionOption[];
  correctKey: ChoiceKey;
  /** IRT 2PL discrimination parameter (a > 0) */
  irtA: number;
  /** IRT 2PL difficulty parameter (b in [-2, +2.5]) */
  irtB: number;
  formal: FormalDiscussion;
  fast: FastStrategy;
}

export interface StimulusParagraph {
  /** Plain text or inline markers **bold target** for referenced phrases/sentences */
  text: string;
  /** Optional explicit label (unused for pure prose) */
  lang?: 'id' | 'en';
}

export interface StimulusGroup {
  id: number; // 1–6
  label: string; // e.g., "Teks 1"
  title: string;
  domain: string;
  sourceNote: string;
  stimulusType: 'paragraf-panjang';
  questionRange: [number, number];
  paragraphs: StimulusParagraph[];
  boldNote?: string;
}

export interface PersistedProgress {
  version: number;
  mode: AppMode;
  activeGroupIndex: number;
  activeQuestionNumber: number;
  answers: Record<number, ChoiceKey>;
  flagged: Record<number, boolean>;
  tryoutSubmitted: boolean;
  remainingSeconds: number;
  fontSizeScale: 0 | 1 | 2;
  updatedAt: string;
}

export interface GroupBreakdown {
  groupId: number;
  label: string;
  title: string;
  domain: string;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracyPct: number;
}

export interface IrtScoreReport {
  score: number; // 200–800
  theta: number;
  standardError: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  accuracyPct: number;
  levelLabel: string;
  levelSummary: string;
  recommendations: string[];
  groupBreakdown: GroupBreakdown[];
  isInsufficientForStableIrt: boolean;
}
