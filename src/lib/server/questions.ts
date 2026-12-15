import { HISTORY_LIMIT } from "@/lib/questions/history";
import crypto from "node:crypto";
import { ensureDbReady } from "./db";
import {
  figuralSet, numericSet, verbalTopics,
  generateFiguralQuestion, generateRandomNumerikQuestion,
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
  const cleanExclude = [...new Set(excludeIds.filter(Boolean).slice(-HISTORY_LIMIT))];

  // Sample one question per topic before repeating a topic, preferring unseen IDs.
  const priority = cleanExclude.length
    ? `CASE id ${cleanExclude.map((_,i) => `WHEN ? THEN ${i+1}`).join(" ")} ELSE 0 END,`
    : "";
  const topics = category === "TIU" ? verbalTopics : [];
  const filter = topics.length ? `AND subtopic IN (${topics.map(() => "?").join(",")})` : "";
  const rows = await db.execute({
    sql: `SELECT id, category, subtopic, source_tag, prompt, options_json, explanation
          FROM questions WHERE category = ? AND active = 1 ${filter}
          ORDER BY ROW_NUMBER() OVER (PARTITION BY subtopic ORDER BY ${priority} RANDOM()),
                   RANDOM() LIMIT ?`,
    args: [category, ...topics, ...cleanExclude, limit],
  });
  return rows.rows.map(rowToQuestion);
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
    case "tiu-numerik":
      return numericSet(5);
    case "tiu-figural":
      return figuralSet(5);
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
      const mixed: Question[] = [
        ...twk,
        ...verbal,
        ...tkp,
        ...numericSet(5),
        ...figuralSet(3),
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

export async function generateMiniTryoutFromDb(
  excludeIds: string[] = []
): Promise<Question[]> {
  // Exact 1/5 scale of official KepmenPAN-RB 674/2026 CAT SKD:
  // 110 soal (30 TWK, 35 TIU, 45 TKP) -> 22 soal (6 TWK, 7 TIU, 9 TKP), 20 menit.
  const [twk, verbal2026, tkp] = await Promise.all([
    queryByCategory("TWK", 6, excludeIds),
    queryByCategory("TIU", 2, excludeIds),
    queryByCategory("TKP", 9, excludeIds),
  ]);

  const tiu = [...verbal2026, ...numericSet(3), ...figuralSet(2)];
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
    {
      sql: `SELECT category, COUNT(*) as cnt FROM questions WHERE active = 1
            AND (category <> 'TIU' OR subtopic IN (${verbalTopics.map(() => "?").join(",")}))
            GROUP BY category`,
      args: verbalTopics,
    }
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
