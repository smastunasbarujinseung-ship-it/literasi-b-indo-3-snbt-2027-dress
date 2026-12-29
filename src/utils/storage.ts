import { ChoiceKey, PersistedProgress } from '../types/quiz';

export const STORAGE_KEY = 'ldbi_gacor_mj3_progress_v1';
export const DEFAULT_TRYOUT_SECONDS = Math.round(42.5 * 60); // 42 menit 30 detik sesuai PDF (2550 detik)

export function createInitialProgress(): PersistedProgress {
  return {
    version: 1,
    mode: 'latihan',
    activeGroupIndex: 0,
    activeQuestionNumber: 1,
    answers: {},
    flagged: {},
    tryoutSubmitted: false,
    remainingSeconds: DEFAULT_TRYOUT_SECONDS,
    fontSizeScale: 1,
    updatedAt: new Date().toISOString(),
  };
}

export function loadProgress(): PersistedProgress {
  if (typeof window === 'undefined') {
    return createInitialProgress();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    if (!parsed || typeof parsed !== 'object') return createInitialProgress();

    const validAnswers: Record<number, ChoiceKey> = {};
    if (parsed.answers && typeof parsed.answers === 'object') {
      const validKeys = new Set<ChoiceKey>(['A', 'B', 'C', 'D', 'E']);
      for (const [k, v] of Object.entries(parsed.answers)) {
        const num = Number(k);
        if (Number.isInteger(num) && num >= 1 && num <= 30 && validKeys.has(v as ChoiceKey)) {
          validAnswers[num] = v as ChoiceKey;
        }
      }
    }

    const validFlagged: Record<number, boolean> = {};
    if (parsed.flagged && typeof parsed.flagged === 'object') {
      for (const [k, v] of Object.entries(parsed.flagged)) {
        const num = Number(k);
        if (Number.isInteger(num) && num >= 1 && num <= 30 && v === true) {
          validFlagged[num] = true;
        }
      }
    }

    const activeGroupIndex =
      typeof parsed.activeGroupIndex === 'number' &&
      parsed.activeGroupIndex >= 0 &&
      parsed.activeGroupIndex <= 5
        ? parsed.activeGroupIndex
        : 0;

    const activeQuestionNumber =
      typeof parsed.activeQuestionNumber === 'number' &&
      parsed.activeQuestionNumber >= 1 &&
      parsed.activeQuestionNumber <= 30
        ? parsed.activeQuestionNumber
        : activeGroupIndex * 5 + 1;

    const fontSizeScale: 0 | 1 | 2 =
      parsed.fontSizeScale === 0 || parsed.fontSizeScale === 2 ? parsed.fontSizeScale : 1;

    return {
      version: 1,
      mode: parsed.mode === 'tryout' ? 'tryout' : 'latihan',
      activeGroupIndex,
      activeQuestionNumber,
      answers: validAnswers,
      flagged: validFlagged,
      tryoutSubmitted: Boolean(parsed.tryoutSubmitted),
      remainingSeconds:
        typeof parsed.remainingSeconds === 'number' &&
        parsed.remainingSeconds >= 0 &&
        parsed.remainingSeconds <= DEFAULT_TRYOUT_SECONDS
          ? parsed.remainingSeconds
          : DEFAULT_TRYOUT_SECONDS,
      fontSizeScale,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: PersistedProgress): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: PersistedProgress = {
      ...progress,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or sandbox restrictions gracefully
  }
}

export function clearProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage restrictions
  }
}
