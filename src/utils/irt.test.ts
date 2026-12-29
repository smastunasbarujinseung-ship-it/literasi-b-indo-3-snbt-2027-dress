import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS, STIMULUS_GROUPS, TOTAL_GROUPS, TOTAL_QUESTIONS } from '../data/questionBank';
import { COVER_MOTIVATION, GROUP_MOTIVATIONS, RESULTS_MOTIVATION } from '../data/motivations';
import { computeIrtReport, estimateThetaMap, irt2plProbability, thetaToSnbtScale } from './irt';
import { detectTextLang, splitIntoSpeechChunks } from './speech';
import { ChoiceKey } from '../types/quiz';

test('Question bank matches PDF structure strictly: 30 questions, 6 groups of 5, sequential 1..30', () => {
  assert.equal(TOTAL_QUESTIONS, 30);
  assert.equal(TOTAL_GROUPS, 6);
  assert.equal(ALL_QUESTIONS.length, 30);
  assert.equal(STIMULUS_GROUPS.length, 6);

  STIMULUS_GROUPS.forEach((group, idx) => {
    assert.equal(group.id, idx + 1);
    const expectedStart = idx * 5 + 1;
    const expectedEnd = idx * 5 + 5;
    assert.deepEqual(group.questionRange, [expectedStart, expectedEnd]);
    assert.equal(group.stimulusType, 'paragraf-panjang');

    const groupQuestions = ALL_QUESTIONS.filter((q) => q.groupId === group.id);
    assert.equal(groupQuestions.length, 5);
    assert.deepEqual(
      groupQuestions.map((q) => q.number),
      [expectedStart, expectedStart + 1, expectedStart + 2, expectedStart + 3, expectedStart + 4]
    );
  });

  // Paragraph counts match source PDF: Teks 1–5 have 4 paragraphs, Teks 6 has 3 paragraphs
  assert.deepEqual(
    STIMULUS_GROUPS.map((g) => g.paragraphs.length),
    [4, 4, 4, 4, 4, 3]
  );

  // Bold target markers present for Q9 (Teks 2 P4), Q16 (Teks 4 P4), Q25 (Teks 5 P3), Q26 (Teks 6 P3)
  assert.ok(STIMULUS_GROUPS[1].paragraphs[3].text.includes('**entitas pengembang tersebut**'));
  assert.ok(STIMULUS_GROUPS[3].paragraphs[3].text.includes('**gulung tikar**'));
  assert.ok(STIMULUS_GROUPS[4].paragraphs[2].text.includes('**mengerek**'));
  assert.ok(STIMULUS_GROUPS[5].paragraphs[2].text.includes('**Penggalian arkeologi'));
});

test('Every question has unique A-E options, valid key, and aligned formal & fast discussions', () => {
  for (const q of ALL_QUESTIONS) {
    assert.deepEqual(
      q.options.map((o) => o.key),
      ['A', 'B', 'C', 'D', 'E']
    );
    const correctOption = q.options.find((o) => o.key === q.correctKey);
    assert.ok(correctOption, `Q${q.number} correctKey ${q.correctKey} must exist`);

    assert.ok(q.irtA > 0.5 && q.irtA < 2.5, `Q${q.number} invalid IRT a`);
    assert.ok(q.irtB >= -2.0 && q.irtB <= 2.5, `Q${q.number} invalid IRT b`);

    assert.equal(q.formal.optionAnalyses.length, 5);
    const markedCorrect = q.formal.optionAnalyses.filter((a) => a.verdict === 'benar');
    assert.equal(markedCorrect.length, 1, `Q${q.number} must have exactly one benar option analysis`);
    assert.equal(
      markedCorrect[0].key,
      q.correctKey,
      `Q${q.number} formal discussion key must match correctKey`
    );
    assert.ok(q.formal.coreProblem.length > 15);
    assert.ok(q.formal.conclusion.length > 10);
    assert.ok(q.fast.trick.length > 10);
    assert.ok(q.fast.keywords.length >= 2);
  }
});

test('Motivations across cover, all 6 passage pages, and results have zero duplicates', () => {
  const allQuotes = [
    COVER_MOTIVATION.header,
    COVER_MOTIVATION.footer,
    RESULTS_MOTIVATION.header,
    RESULTS_MOTIVATION.footer,
  ];
  for (let i = 1; i <= 6; i++) {
    allQuotes.push(GROUP_MOTIVATIONS[i].header);
    allQuotes.push(GROUP_MOTIVATIONS[i].footer);
  }
  const uniqueQuotes = new Set(allQuotes);
  assert.equal(uniqueQuotes.size, allQuotes.length, 'Every page motivation must be unique');
});

test('IRT 2PL math behaves accurately, monotonically, and rewards harder items', () => {
  assert.ok(Math.abs(irt2plProbability(0.5, 1.2, 0.5) - 0.5) < 1e-9);
  assert.ok(irt2plProbability(1.5, 1.2, 0.5) > 0.5);
  assert.ok(irt2plProbability(-0.5, 1.2, 0.5) < 0.5);

  const allWrong = computeIrtReport(ALL_QUESTIONS, STIMULUS_GROUPS, {});
  assert.equal(allWrong.score, 200);
  assert.equal(allWrong.unansweredCount, 30);
  assert.equal(allWrong.isInsufficientForStableIrt, true);

  // Answering only 3 easy items must NOT yield a high score
  const sortedByB = [...ALL_QUESTIONS].sort((a, b) => a.irtB - b.irtB);
  const threeEasy: Record<number, ChoiceKey> = {};
  for (const q of sortedByB.slice(0, 3)) {
    threeEasy[q.number] = q.correctKey;
  }
  const threeEasyReport = computeIrtReport(ALL_QUESTIONS, STIMULUS_GROUPS, threeEasy);
  assert.ok(threeEasyReport.score < 360, `Expected <360 for 3 easy items, got ${threeEasyReport.score}`);

  // Answering 15 hardest items must score higher than answering 15 easiest items
  const fifteenEasy: Record<number, ChoiceKey> = {};
  const fifteenHard: Record<number, ChoiceKey> = {};
  sortedByB.slice(0, 15).forEach((q) => (fifteenEasy[q.number] = q.correctKey));
  sortedByB.slice(15, 30).forEach((q) => (fifteenHard[q.number] = q.correctKey));

  const easyReport = computeIrtReport(ALL_QUESTIONS, STIMULUS_GROUPS, fifteenEasy);
  const hardReport = computeIrtReport(ALL_QUESTIONS, STIMULUS_GROUPS, fifteenHard);
  assert.ok(
    hardReport.score > easyReport.score,
    `Hard (${hardReport.score}) must exceed Easy (${easyReport.score}) in IRT 2PL`
  );

  // All 30 correct must score near 800
  const allRight: Record<number, ChoiceKey> = {};
  ALL_QUESTIONS.forEach((q) => (allRight[q.number] = q.correctKey));
  const perfectReport = computeIrtReport(ALL_QUESTIONS, STIMULUS_GROUPS, allRight);
  assert.ok(perfectReport.score >= 760 && perfectReport.score <= 800, `Got ${perfectReport.score}`);
  assert.equal(perfectReport.correctCount, 30);
  assert.equal(perfectReport.accuracyPct, 100);
  assert.equal(perfectReport.isInsufficientForStableIrt, false);

  // Bounds sanity
  assert.equal(thetaToSnbtScale(-10), 200);
  assert.equal(thetaToSnbtScale(10), 800);
  assert.ok(estimateThetaMap([]).theta === 0);
});

test('Speech helpers detect Indonesian vs English and split long text cleanly', () => {
  assert.equal(
    detectTextLang('Pernyataan berikut yang tidak selaras dengan informasi dalam bacaan adalah'),
    'id-ID'
  );
  assert.equal(
    detectTextLang('Which of the following statements about the passage would the author agree with?'),
    'en-US'
  );

  const longParagraph = Array(6)
    .fill('Kalimat ini menguji pemecahan paragraf panjang agar narator tidak berhenti di tengah pembacaan.')
    .join(' ');
  const chunks = splitIntoSpeechChunks(longParagraph, 200);
  assert.ok(chunks.length >= 3);
  for (const chunk of chunks) {
    assert.ok(chunk.length <= 210);
  }
});
