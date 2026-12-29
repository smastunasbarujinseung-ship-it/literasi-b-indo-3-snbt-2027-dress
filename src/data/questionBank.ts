import { QuestionItem, StimulusGroup } from '../types/quiz';
import { GROUPS_PART_1, QUESTIONS_PART_1 } from './bankPart1';
import { GROUPS_PART_2, QUESTIONS_PART_2 } from './bankPart2';
import { GROUPS_PART_3, QUESTIONS_PART_3 } from './bankPart3';

export const STIMULUS_GROUPS: StimulusGroup[] = [
  ...GROUPS_PART_1,
  ...GROUPS_PART_2,
  ...GROUPS_PART_3,
];

export const ALL_QUESTIONS: QuestionItem[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
];

export const TOTAL_QUESTIONS = ALL_QUESTIONS.length; // 30 soal sesuai PDF
export const TOTAL_GROUPS = STIMULUS_GROUPS.length; // 6 teks bacaan sesuai PDF
export const TRYOUT_DURATION_MINUTES = 42.5; // 42,5 menit sesuai PDF

export function getQuestionsByGroup(groupId: number): QuestionItem[] {
  return ALL_QUESTIONS.filter((q) => q.groupId === groupId);
}

export function getGroupByQuestionNumber(questionNumber: number): StimulusGroup | undefined {
  const question = ALL_QUESTIONS.find((q) => q.number === questionNumber);
  if (!question) return undefined;
  return STIMULUS_GROUPS.find((g) => g.id === question.groupId);
}
