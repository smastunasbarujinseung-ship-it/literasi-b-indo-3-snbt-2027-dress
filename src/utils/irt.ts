import { ChoiceKey, GroupBreakdown, IrtScoreReport, QuestionItem, StimulusGroup } from '../types/quiz';

/**
 * IRT 2-Parameter Logistic (2PL) probability function:
 * P(u_i = 1 | theta) = 1 / (1 + exp(-a_i * (theta - b_i)))
 */
export function irt2plProbability(theta: number, a: number, b: number): number {
  const z = Math.max(-35, Math.min(35, a * (theta - b)));
  return 1 / (1 + Math.exp(-z));
}

/**
 * Item Fisher information for the 2PL model:
 * I_i(theta) = a_i^2 * P_i(theta) * (1 - P_i(theta))
 */
export function irt2plInformation(theta: number, a: number, b: number): number {
  const p = irt2plProbability(theta, a, b);
  return a * a * p * (1 - p);
}

/**
 * Estimates latent ability (theta) using Maximum A Posteriori (MAP) estimation
 * with a weakly informative normal prior N(0, sigma^2), sigma = 1.35.
 * Unanswered items are scored as 0 (incorrect/no credit) in UTBK-style scoring.
 *
 * Uses grid search followed by damped Newton-Raphson refinement to guarantee
 * global convergence on the strictly concave log-posterior.
 */
export function estimateThetaMap(
  items: ReadonlyArray<{ a: number; b: number; isCorrect: boolean }>,
  priorSigma = 1.35
): { theta: number; standardError: number } {
  if (items.length === 0) {
    return { theta: 0, standardError: priorSigma };
  }

  const priorVar = priorSigma * priorSigma;
  const logPosterior = (theta: number): number => {
    let ll = -(theta * theta) / (2 * priorVar);
    for (const item of items) {
      const p = Math.max(1e-12, Math.min(1 - 1e-12, irt2plProbability(theta, item.a, item.b)));
      ll += item.isCorrect ? Math.log(p) : Math.log(1 - p);
    }
    return ll;
  };

  // Coarse grid scan on [-3.5, 3.5] to avoid poor starting points
  let bestTheta = 0;
  let bestLp = -Infinity;
  for (let t = -3.5; t <= 3.501; t += 0.1) {
    const lp = logPosterior(t);
    if (lp > bestLp) {
      bestLp = lp;
      bestTheta = t;
    }
  }

  // Newton-Raphson refinement on the strictly concave log-posterior
  let theta = bestTheta;
  for (let iter = 0; iter < 25; iter++) {
    let firstDeriv = -theta / priorVar;
    let negSecondDeriv = 1 / priorVar;

    for (const item of items) {
      const p = irt2plProbability(theta, item.a, item.b);
      const u = item.isCorrect ? 1 : 0;
      firstDeriv += item.a * (u - p);
      negSecondDeriv += item.a * item.a * p * (1 - p);
    }

    const step = firstDeriv / negSecondDeriv;
    theta = Math.max(-3.5, Math.min(3.5, theta + step));
    if (Math.abs(step) < 1e-6) break;
  }

  let totalInfo = 1 / priorVar;
  for (const item of items) {
    totalInfo += irt2plInformation(theta, item.a, item.b);
  }
  const standardError = 1 / Math.sqrt(totalInfo);

  return {
    theta: Number(theta.toFixed(3)),
    standardError: Number(standardError.toFixed(3)),
  };
}

/**
 * Converts theta linearly onto the 200–800 SNBT practice scale.
 * Reference bounds calibrated against the 30-item bank:
 * theta = 0.0 -> 500
 * theta ≈ -2.6 -> ~211 (all wrong)
 * theta ≈ +2.6 -> ~789 (all right)
 */
export function thetaToSnbtScale(theta: number): number {
  const scaled = 500 + (theta / 2.65) * 300;
  return Math.max(200, Math.min(800, Math.round(scaled)));
}

export function getLevelInterpretation(score: number): {
  label: string;
  summary: string;
} {
  if (score >= 700) {
    return {
      label: 'Penalaran Luar Biasa',
      summary:
        'Penguasaan literasi kritis Anda sudah melampaui tingkat rata-rata tinggi. Pertahankan ketelitian saat membaca pengecoh implisit dan konsistensi manajemen waktu agar puncak performa ini stabil di hari UTBK-SNBT 2027.',
    };
  }
  if (score >= 600) {
    return {
      label: 'Kompetensi Kuat',
      summary:
        'Anda sudah mampu membedah gagasan tersirat, menilai validitas argumen, dan menyaring bukti dengan baik. Fokus selanjutnya adalah menaklukkan butir tingkat kesulitan tinggi agar skor terdorong mendekati zona 700+.',
    };
  }
  if (score >= 500) {
    return {
      label: 'Fondasi Mantap',
      summary:
        'Dasar pemahaman bacaan dan penalaran Anda berada pada jalur yang positif. Dengan membiasakan teknik membaca aktif dan membandingkan setiap opsi dengan bukti teks, kenaikan skor signifikan sangat realistis dicapai.',
    };
  }
  if (score >= 400) {
    return {
      label: 'Bertumbuh & Berpotensi',
      summary:
        'Setiap kesalahan di sesi latihan adalah tabungan berharga sebelum ujian sesungguhnya. Buka pembahasan formal dan strategi cepat untuk memetakan pola pengecoh yang paling sering menjebak Anda.',
    };
  }
  return {
    label: 'Tahap Pemanasan Awal',
    summary:
      'Jangan berkecil hati! Skor awal ini hanyalah titik berangkat. Mulailah perlahan dari satu teks bacaan, aktifkan narator bila perlu, dan pahami hubungan pertanyaan dengan kalimat kunci sebelum berburu kecepatan.',
  };
}

export function computeIrtReport(
  questions: ReadonlyArray<QuestionItem>,
  groups: ReadonlyArray<StimulusGroup>,
  answers: Readonly<Record<number, ChoiceKey>>
): IrtScoreReport {
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const irtItems = questions.map((q) => {
    const userChoice = answers[q.number];
    const isCorrect = userChoice === q.correctKey;
    if (!userChoice) {
      unansweredCount += 1;
    } else if (isCorrect) {
      correctCount += 1;
    } else {
      wrongCount += 1;
    }
    return {
      a: q.irtA,
      b: q.irtB,
      isCorrect,
    };
  });

  const answeredCount = correctCount + wrongCount;
  const totalQuestions = questions.length;
  const isInsufficientForStableIrt = answeredCount < 5;

  const { theta, standardError } =
    answeredCount === 0
      ? { theta: -2.65, standardError: 1.35 }
      : estimateThetaMap(irtItems);

  const score = answeredCount === 0 ? 200 : thetaToSnbtScale(theta);
  const accuracyPct =
    totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 1000) / 10;

  const groupBreakdown: GroupBreakdown[] = groups.map((g) => {
    const gQuestions = questions.filter((q) => q.groupId === g.id);
    let gCorrect = 0;
    let gWrong = 0;
    let gUnanswered = 0;
    for (const q of gQuestions) {
      const choice = answers[q.number];
      if (!choice) gUnanswered += 1;
      else if (choice === q.correctKey) gCorrect += 1;
      else gWrong += 1;
    }
    return {
      groupId: g.id,
      label: g.label,
      title: g.title,
      domain: g.domain,
      total: gQuestions.length,
      correct: gCorrect,
      wrong: gWrong,
      unanswered: gUnanswered,
      accuracyPct: gQuestions.length ? Math.round((gCorrect / gQuestions.length) * 100) : 0,
    };
  });

  const { label: levelLabel, summary: levelSummary } = getLevelInterpretation(score);

  const recommendations: string[] = [];
  if (unansweredCount > 0) {
    recommendations.push(
      `Masih ada ${unansweredCount} soal yang belum terjawab. Pada latihan berikutnya, biasakan mengatur alokasi sekitar 7 menit per teks bacaan agar seluruh 30 soal sempat dikerjakan.`
    );
  }
  const weakestGroups = [...groupBreakdown]
    .sort((a, b) => a.accuracyPct - b.accuracyPct)
    .slice(0, 2)
    .filter((g) => g.accuracyPct < 80);

  if (weakestGroups.length > 0) {
    const labels = weakestGroups.map((g) => `${g.label} (${g.domain})`).join(' dan ');
    recommendations.push(
      `Prioritaskan pendalaman ulang pada ${labels} dengan membaca tab Pembahasan Formal untuk mengidentifikasi celah penalaran, lalu ulangi dengan tab Strategi Gacor.`
    );
  }
  if (accuracyPct >= 80 && unansweredCount === 0) {
    recommendations.push(
      'Akurasi dan kelengkapan Anda sangat solid. Tantang diri Anda di Mode Try Out dengan target waktu di bawah 38 menit tanpa kehilangan ketelitian pada soal bercetak tebal dan pengecualian.'
    );
  } else if (recommendations.length < 2) {
    recommendations.push(
      'Latih kebiasaan menandai kata kunci negatif (kecuali, tidak relevan, belum bisa dikatakan) sebelum membaca opsi jawaban agar tidak terjebak bias konfirmasi.'
    );
  }
  recommendations.push(
    'Gunakan fitur Narator pada teks bacaan panjang saat kelelahan membaca untuk melatih pemetaan gagasan utama secara auditori sekaligus visual.'
  );

  return {
    score,
    theta,
    standardError,
    totalQuestions,
    correctCount,
    wrongCount,
    unansweredCount,
    accuracyPct,
    levelLabel,
    levelSummary,
    recommendations,
    groupBreakdown,
    isInsufficientForStableIrt,
  };
}
