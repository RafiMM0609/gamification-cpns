import { TKP_BANK } from "./tkp";
import { TKP_EXTRA } from "./tkp-extra";
import {
  generateAljabarKuadratQuestion,
  generateBerhitungCepatQuestion,
  generateDeretLompatQuestion,
  generateDeretQuestion,
  figuralSet, numericSet, verbalSet,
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

function topicSet(bank: Question[], count: number, seenIds: string[]): Question[] {
  const rank = new Map(seenIds.map((id,i) => [id,i+1]));
  const groups = new Map<string, Question[]>();
  for (const q of shuffle(bank)) {
    if (!groups.has(q.subtopic)) groups.set(q.subtopic, []);
    groups.get(q.subtopic)!.push(q);
  }
  for (const group of groups.values()) {
    group.sort((a,b) => (rank.get(b.id) ?? 0) - (rank.get(a.id) ?? 0));
  }
  const result: Question[] = [];
  while (groups.size && result.length < count) {
    for (const [topic, group] of shuffle([...groups])) {
      const q = group.pop()!;
      result.push({ ...q, options: shuffle(q.options) });
      if (!group.length) groups.delete(topic);
      if (result.length === count) break;
    }
  }
  return result;
}

export function getAllStaticQuestions(): Question[] {
  return [...ALL_TWK, ...ALL_TIU_VERBAL, ...ALL_TKP];
}

export function getDrillQuestions(
  mode: DrillMode,
  vaultIds: string[] = [],
  seenIds: string[] = []
): Question[] {
  switch (mode) {
    case "twk":
      return topicSet(ALL_TWK, 5, seenIds);
    case "tiu-numerik":
      return numericSet(5);
    case "tiu-figural":
      return figuralSet(5);
    case "tiu-verbal":
      return verbalSet(ALL_TIU_VERBAL, 5, seenIds);
    case "tkp":
      return topicSet(ALL_TKP, 5, seenIds);
    case "vault": {
      const bank = getAllStaticQuestions();
      const matched = bank.filter((q) => vaultIds.includes(q.id));
      return matched.length > 0 ? matched.map(q => ({ ...q, options: shuffle(q.options) })) : topicSet(ALL_TWK, 3, seenIds);
    }
    case "sprint":
      return shuffle([
        ...topicSet(ALL_TWK, 8, seenIds), ...verbalSet(ALL_TIU_VERBAL, 6, seenIds),
        ...topicSet(ALL_TKP, 4, seenIds), ...numericSet(5), ...figuralSet(3),
      ]);
    case "campuran":
    default:
      return [
        topicSet(ALL_TWK, 1, seenIds)[0],
        generateRandomNumerikQuestion(1),
        generateFiguralQuestion(-1),
        verbalSet(ALL_TIU_VERBAL, 1, seenIds)[0],
        topicSet(ALL_TKP, 1, seenIds)[0],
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
export function generateMiniTryout(seenIds: string[] = []): Question[] {
  const twk = topicSet(ALL_TWK, 6, seenIds);
  const tiu = [...verbalSet(ALL_TIU_VERBAL, 2, seenIds), ...numericSet(3), ...figuralSet(2)];
  const tkp = topicSet(ALL_TKP, 9, seenIds);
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
  figuralSet, numericSet, verbalSet,
  generateFiguralQuestion,
  generateHitungCepatQuestion,
  generateKuantitatifQuestion,
  generatePerbandinganQuestion,
  generatePersentaseQuestion,
  generateRandomNumerikQuestion,
  generateRasioUmurQuestion,
};
