import crypto from "node:crypto";
import { ensureDbReady } from "./db";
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
} from "@/lib/questions/tiu";
import type {
  Category,
  DrillMode,
  Question,
  QuestionOption,
} from "@/lib/questions/types";

function shuffleOptions(opts: QuestionOption[]): QuestionOption[] {
  const arr = opts.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function rowToQuestion(row: Record<string, unknown>): Question {
  const rawOptions = JSON.parse(String(row.options_json)) as QuestionOption[];
  return {
    id: String(row.id),
    category: String(row.category) as Category,
    subtopic: String(row.subtopic),
    sourceTag: String(row.source_tag),
    prompt: String(row.prompt),
    options: shuffleOptions(rawOptions),
    explanation: String(row.explanation),
  };
}

export async function queryByCategory(
  category: Category,
  limit: number,
  excludeIds: string[] = []
): Promise<Question[]> {
  const db = await ensureDbReady();
  const cleanExclude = excludeIds.filter(Boolean).slice(0, 300);

  let pickedRows: Record<string, unknown>[] = [];

  if (cleanExclude.length > 0) {
    const placeholders = cleanExclude.map(() => "?").join(",");
    const res = await db.execute({
      sql: `SELECT id, category, subtopic, source_tag, prompt, options_json, explanation
            FROM questions
            WHERE category = ? AND active = 1 AND id NOT IN (${placeholders})
            ORDER BY RANDOM()
            LIMIT ?`,
      args: [category, ...cleanExclude, limit],
    });
    pickedRows = res.rows as unknown as Record<string, unknown>[];
  }

  // If unseen pool is exhausted (or no excludeIds), fill remaining slots without duplicates
  if (pickedRows.length < limit) {
    const remaining = limit - pickedRows.length;
    const alreadyPicked = pickedRows.map((r) => String(r.id));
    if (alreadyPicked.length > 0) {
      const ph = alreadyPicked.map(() => "?").join(",");
      const topUp = await db.execute({
        sql: `SELECT id, category, subtopic, source_tag, prompt, options_json, explanation
              FROM questions
              WHERE category = ? AND active = 1 AND id NOT IN (${ph})
              ORDER BY RANDOM()
              LIMIT ?`,
        args: [category, ...alreadyPicked, remaining],
      });
      pickedRows = [
        ...pickedRows,
        ...(topUp.rows as unknown as Record<string, unknown>[]),
      ];
    } else {
      const fresh = await db.execute({
        sql: `SELECT id, category, subtopic, source_tag, prompt, options_json, explanation
              FROM questions
              WHERE category = ? AND active = 1
              ORDER BY RANDOM()
              LIMIT ?`,
        args: [category, remaining],
      });
      pickedRows = fresh.rows as unknown as Record<string, unknown>[];
    }
  }

  return pickedRows.map((r) => rowToQuestion(r));
}

export async function queryByIds(ids: string[]): Promise<Question[]> {
  if (ids.length === 0) return [];
  const db = await ensureDbReady();
  const placeholders = ids.map(() => "?").join(",");
  const res = await db.execute({
    sql: `SELECT id, category, subtopic, source_tag, prompt, options_json, explanation
          FROM questions
          WHERE active = 1 AND id IN (${placeholders})`,
    args: ids,
  });
  return res.rows.map((r) => rowToQuestion(r as unknown as Record<string, unknown>));
}

export async function getDrillQuestionsFromDb(
  mode: DrillMode,
  vaultIds: string[] = [],
  excludeIds: string[] = []
): Promise<Question[]> {
  switch (mode) {
    case "twk":
      return queryByCategory("TWK", 5, excludeIds);
    case "tiu-numerik": {
      const pool = [
        generateDeretQuestion,
        generateDeretLompatQuestion,
        generateKuantitatifQuestion,
        generateBerhitungCepatQuestion,
        generateAljabarKuadratQuestion,
        generatePersentaseQuestion,
        generatePerbandinganQuestion,
        generateRasioUmurQuestion,
        generateHitungCepatQuestion,
      ];
      // Shuffle pool and pick 5 distinct Numerik types per drill!
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      return pool.slice(0, 5).map((gen, idx) => gen(idx + 1));
    }
    case "tiu-figural": {
      const indices = [0, 1, 2, 3, 4, 5];
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      return indices.slice(0, 5).map((i) => generateFiguralQuestion(i));
    }
    case "tiu-verbal":
      return queryByCategory("TIU", 5, excludeIds);
    case "tkp":
      return queryByCategory("TKP", 5, excludeIds);
    case "vault": {
      const matched = await queryByIds(vaultIds);
      return matched.length > 0 ? matched : queryByCategory("TWK", 3, excludeIds);
    }
    case "sprint": {
      const [twk, verbal, tkp] = await Promise.all([
        queryByCategory("TWK", 8, excludeIds),
        queryByCategory("TIU", 6, excludeIds),
        queryByCategory("TKP", 4, excludeIds),
      ]);
      const figIndices = [0, 1, 2, 3, 4, 5];
      for (let i = figIndices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [figIndices[i], figIndices[j]] = [figIndices[j], figIndices[i]];
      }
      const mixed: Question[] = [
        ...twk,
        ...verbal,
        ...tkp,
        generateDeretQuestion(1),
        generateBerhitungCepatQuestion(2),
        generatePersentaseQuestion(3),
        generatePerbandinganQuestion(4),
        generateRandomNumerikQuestion(5),
        generateFiguralQuestion(figIndices[0]),
        generateFiguralQuestion(figIndices[1]),
        generateFiguralQuestion(figIndices[2]),
      ];
      for (let i = mixed.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
      }
      return mixed;
    }
    case "campuran":
    default: {
      const [twk, verbal, tkp] = await Promise.all([
        queryByCategory("TWK", 1, excludeIds),
        queryByCategory("TIU", 1, excludeIds),
        queryByCategory("TKP", 1, excludeIds),
      ]);
      return [
        ...twk,
        generateRandomNumerikQuestion(1),
        generateFiguralQuestion(-1),
        ...verbal,
        ...tkp,
      ];
    }
  }
}

export async function queryBySubtopics(
  category: Category,
  subtopics: string[],
  limit: number,
  excludeIds: string[] = []
): Promise<Question[]> {
  if (subtopics.length === 0) return queryByCategory(category, limit, excludeIds);
  const db = await ensureDbReady();
  const cleanExclude = excludeIds.filter(Boolean).slice(0, 300);
  const subPh = subtopics.map(() => "?").join(",");

  let pickedRows: Record<string, unknown>[] = [];

  if (cleanExclude.length > 0) {
    const exPh = cleanExclude.map(() => "?").join(",");
    const res = await db.execute({
      sql: `SELECT id, category, subtopic, source_tag, prompt, options_json, explanation
            FROM questions
            WHERE category = ? AND active = 1
              AND subtopic IN (${subPh})
              AND id NOT IN (${exPh})
            ORDER BY RANDOM()
            LIMIT ?`,
      args: [category, ...subtopics, ...cleanExclude, limit],
    });
    pickedRows = res.rows as unknown as Record<string, unknown>[];
  }

  if (pickedRows.length < limit) {
    const remaining = limit - pickedRows.length;
    const alreadyPicked = pickedRows.map((r) => String(r.id));
    if (alreadyPicked.length > 0) {
      const ph = alreadyPicked.map(() => "?").join(",");
      const topUp = await db.execute({
        sql: `SELECT id, category, subtopic, source_tag, prompt, options_json, explanation
              FROM questions
              WHERE category = ? AND active = 1
                AND subtopic IN (${subPh})
                AND id NOT IN (${ph})
              ORDER BY RANDOM()
              LIMIT ?`,
        args: [category, ...subtopics, ...alreadyPicked, remaining],
      });
      pickedRows = [
        ...pickedRows,
        ...(topUp.rows as unknown as Record<string, unknown>[]),
      ];
    } else {
      const fresh = await db.execute({
        sql: `SELECT id, category, subtopic, source_tag, prompt, options_json, explanation
              FROM questions
              WHERE category = ? AND active = 1
                AND subtopic IN (${subPh})
              ORDER BY RANDOM()
              LIMIT ?`,
        args: [category, ...subtopics, remaining],
      });
      pickedRows = fresh.rows as unknown as Record<string, unknown>[];
    }
  }

  return pickedRows.map((r) => rowToQuestion(r));
}

export async function generateMiniTryoutFromDb(
  excludeIds: string[] = []
): Promise<Question[]> {
  // Exact 1/5 scale of official KepmenPAN-RB 674/2026 CAT SKD:
  // 110 soal (30 TWK, 35 TIU, 45 TKP) -> 22 soal (6 TWK, 7 TIU, 9 TKP), 20 menit.
  const [twk, verbal2026, tkp] = await Promise.all([
    queryByCategory("TWK", 6, excludeIds),
    queryBySubtopics(
      "TIU",
      ["Penalaran Induktif", "Silogisme", "Logika Analitis"],
      2,
      excludeIds
    ),
    queryByCategory("TKP", 9, excludeIds),
  ]);

  const numerikPool = [
    generateBerhitungCepatQuestion,
    generateAljabarKuadratQuestion,
    generateRasioUmurQuestion,
    generatePersentaseQuestion,
    generatePerbandinganQuestion,
    generateHitungCepatQuestion,
  ];
  const extraNumerik =
    numerikPool[Math.floor(Math.random() * numerikPool.length)];
  const deretGen =
    Math.random() < 0.5 ? generateDeretQuestion : generateDeretLompatQuestion;

  const tiu: Question[] = [
    ...verbal2026,
    deretGen(1),
    generateKuantitatifQuestion(2),
    extraNumerik(3),
    generateFigural2026Question(Math.random() < 0.5 ? 0 : 1), // Serial or Analogi
    generateFigural2026Question(Math.random() < 0.5 ? 2 : 3), // Matriks 2x2 or 3x3
  ];

  return [...twk, ...tiu, ...tkp];
}

export async function saveQuestionReport(
  questionId: string,
  reason: string
): Promise<{ id: string }> {
  const db = await ensureDbReady();
  const id = crypto.randomBytes(12).toString("hex");
  await db.execute({
    sql: `INSERT INTO question_reports (id, question_id, reason, created_at)
          VALUES (?, ?, ?, ?)`,
    args: [id, questionId.slice(0, 100), reason.slice(0, 500), new Date().toISOString()],
  });
  return { id };
}

export async function getDbStats(): Promise<{
  total: number;
  byCategory: Record<Category, number>;
}> {
  const db = await ensureDbReady();
  const res = await db.execute(
    `SELECT category, COUNT(*) as cnt FROM questions WHERE active = 1 GROUP BY category`
  );
  const byCategory: Record<Category, number> = { TWK: 0, TIU: 0, TKP: 0 };
  for (const row of res.rows) {
    const cat = String(row.category) as Category;
    if (cat in byCategory) byCategory[cat] = Number(row.cnt);
  }
  return {
    total: byCategory.TWK + byCategory.TIU + byCategory.TKP,
    byCategory,
  };
}
