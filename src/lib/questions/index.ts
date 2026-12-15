import { TKP_BANK } from "./tkp";
import { TKP_EXTRA } from "./tkp-extra";
import {
  generateAljabarKuadratQuestion,
  generateBerhitungCepatQuestion,
  generateDeretLompatQuestion,
  generateDeretQuestion,
  generateFigural2026Question,
  generateFiguralQuestion,
  generateHitungCepatQuestion,
  generateKuantitatifQuestion,
  generatePerbandinganQuestion,
  generatePersentaseQuestion,
  generateRandomNumerikQuestion,
  generateRasioUmurQuestion,
  TIU_VERBAL_BANK,
} from "./tiu";
import { TIU_VERBAL_EXTRA } from "./tiu-verbal-extra";
import { TWK_BANK } from "./twk";
import { TWK_EXTRA } from "./twk-extra";
import type { Category, DrillMode, Question, SubtestScore } from "./types";

const ALL_TWK = [...TWK_BANK, ...TWK_EXTRA];
const ALL_TIU_VERBAL = [...TIU_VERBAL_BANK, ...TIU_VERBAL_EXTRA];
const ALL_TKP = [...TKP_BANK, ...TKP_EXTRA];

function shuffle<T>(items: T[]): T[] {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getAllStaticQuestions(): Question[] {
  return [...ALL_TWK, ...ALL_TIU_VERBAL, ...ALL_TKP];
}

export function getDrillQuestions(
  mode: DrillMode,
  vaultIds: string[] = []
): Question[] {
  switch (mode) {
    case "twk":
      return shuffle(ALL_TWK).slice(0, 5);
    case "tiu-numerik": {
      const pool = shuffle([
        generateDeretQuestion,
        generateDeretLompatQuestion,
        generateKuantitatifQuestion,
        generateBerhitungCepatQuestion,
        generateAljabarKuadratQuestion,
        generatePersentaseQuestion,
        generatePerbandinganQuestion,
        generateRasioUmurQuestion,
        generateHitungCepatQuestion,
      ]);
      return pool.slice(0, 5).map((gen, idx) => gen(idx + 1));
    }
    case "tiu-figural":
      return shuffle([0, 1, 2, 3, 4, 5])
        .slice(0, 5)
        .map((i) => generateFiguralQuestion(i));
    case "tiu-verbal":
      return shuffle(ALL_TIU_VERBAL).slice(0, 5);
    case "tkp":
      return shuffle(ALL_TKP).slice(0, 5);
    case "vault": {
      const bank = getAllStaticQuestions();
      const matched = bank.filter((q) => vaultIds.includes(q.id));
      return matched.length > 0 ? matched : shuffle(ALL_TWK).slice(0, 3);
    }
    case "campuran":
    default:
      return [
        shuffle(ALL_TWK)[0],
        generateRandomNumerikQuestion(1),
        generateFiguralQuestion(-1),
        shuffle(ALL_TIU_VERBAL)[0],
        shuffle(ALL_TKP)[0],
      ];
  }
}

/**
 * Generates a proportional 1/5 CAT BKN Tryout (KepmenPAN-RB 674/2026):
 * 22 questions (6 TWK, 7 TIU, 9 TKP), 20 minutes.
 * Passing grades scaled directly from official 65/150, 80/175, 166/225:
 * - TWK: 15/30 (min 3 benar)
 * - TIU: 20/35 (min 4 benar)
 * - TKP: 34/45
 */
export function generateMiniTryout(): Question[] {
  const twk = shuffle(ALL_TWK).slice(0, 6);
  const verbal2026 = shuffle(
    ALL_TIU_VERBAL.filter((q) => q.subtopic !== "Analogi")
  ).slice(0, 2);
  const tiu = [
    ...verbal2026,
    generateDeretQuestion(1),
    generateKuantitatifQuestion(2),
    generateBerhitungCepatQuestion(3),
    generateFigural2026Question(0),
    generateFigural2026Question(2),
  ];
  const tkp = shuffle(ALL_TKP).slice(0, 9);
  return [...twk, ...tiu, ...tkp];
}

export function scoreAnswer(question: Question, optionId: string): {
  points: number;
  isOptimal: boolean;
} {
  const opt = question.options.find((o) => o.id === optionId);
  if (!opt) return { points: 0, isOptimal: false };
  if (question.category === "TKP") {
    const score = opt.score ?? 1;
    return { points: score, isOptimal: score >= 4 };
  }
  return { points: opt.correct ? 5 : 0, isOptimal: Boolean(opt.correct) };
}

export function evaluateTryout(
  questions: Question[],
  selected: Record<string, string>
): {
  subtests: SubtestScore[];
  totalScore: number;
  maxTotalScore: number;
  allPassed: boolean;
} {
  const categories: Category[] = ["TWK", "TIU", "TKP"];
  const subtests: SubtestScore[] = categories.map((cat) => {
    const qs = questions.filter((q) => q.category === cat);
    let score = 0;
    let correctCount = 0;
    for (const q of qs) {
      const pick = selected[q.id];
      if (!pick) continue;
      const res = scoreAnswer(q, pick);
      score += res.points;
      if (res.isOptimal) correctCount += 1;
    }
    const maxScore = qs.length * 5;
    const passingGrade =
      cat === "TKP"
        ? Math.ceil(maxScore * (166 / 225))
        : cat === "TWK"
          ? Math.ceil((maxScore * (65 / 150)) / 5) * 5
          : Math.ceil((maxScore * (80 / 175)) / 5) * 5;
    return {
      category: cat,
      score,
      maxScore,
      passingGrade,
      passed: score >= passingGrade,
      correctCount,
      totalCount: qs.length,
    };
  });

  const totalScore = subtests.reduce((acc, s) => acc + s.score, 0);
  const maxTotalScore = subtests.reduce((acc, s) => acc + s.maxScore, 0);
  const allPassed = subtests.every((s) => s.passed);

  return { subtests, totalScore, maxTotalScore, allPassed };
}

export * from "./types";
export {
  generateAljabarKuadratQuestion,
  generateBerhitungCepatQuestion,
  generateDeretLompatQuestion,
  generateDeretQuestion,
  generateFigural2026Question,
  generateFiguralQuestion,
  generateHitungCepatQuestion,
  generateKuantitatifQuestion,
  generatePerbandinganQuestion,
  generatePersentaseQuestion,
  generateRandomNumerikQuestion,
  generateRasioUmurQuestion,
};
