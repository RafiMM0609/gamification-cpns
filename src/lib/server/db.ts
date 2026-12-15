import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createClient, type Client, type InStatement } from "@libsql/client";
import { TKP_BANK } from "@/lib/questions/tkp";
import { TKP_EXTRA } from "@/lib/questions/tkp-extra";
import { TIU_VERBAL_BANK } from "@/lib/questions/tiu";
import { TIU_VERBAL_EXTRA } from "@/lib/questions/tiu-verbal-extra";
import { TWK_BANK } from "@/lib/questions/twk";
import { TWK_EXTRA } from "@/lib/questions/twk-extra";
import type { Question } from "@/lib/questions/types";

let client: Client | null = null;
let readyPromise: Promise<void> | null = null;

function getDbFilePath(): string {
  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true, mode: 0o700 });
  }
  return path.join(dataDir, "cpns.db");
}

export function getDbConfig(): { url: string; authToken?: string; isLocalFile: boolean } {
  const rawUrl =
    process.env.TURSO_DATABASE_URL?.trim() ||
    process.env.DATABASE_URL?.trim() ||
    "";
  const url = rawUrl || `file:${getDbFilePath()}`;
  const authToken =
    process.env.TURSO_AUTH_TOKEN?.trim() ||
    process.env.DATABASE_AUTH_TOKEN?.trim() ||
    undefined;
  const isLocalFile = url.startsWith("file:");
  return { url, authToken, isLocalFile };
}

export function getDb(): Client {
  if (!client) {
    const { url, authToken } = getDbConfig();
    client = createClient(authToken ? { url, authToken } : { url });
  }
  return client;
}

function getAllSeedQuestions(): Question[] {
  return [
    ...TWK_BANK,
    ...TWK_EXTRA,
    ...TIU_VERBAL_BANK,
    ...TIU_VERBAL_EXTRA,
    ...TKP_BANK,
    ...TKP_EXTRA,
  ];
}

function getSchemaSeedMarker(allSeed: Question[]): string {
  const hash = crypto
    .createHash("sha256")
    .update(JSON.stringify(allSeed))
    .digest("hex")
    .slice(0, 12);
  return `schema_seed_v1_${hash}`;
}

export async function ensureDbReady(): Promise<Client> {
  const db = getDb();
  if (!readyPromise) {
    readyPromise = (async () => {
      const { isLocalFile } = getDbConfig();
      const allSeed = getAllSeedQuestions();
      const marker = getSchemaSeedMarker(allSeed);

      // Fast path for serverless cold starts: 1-query check if schema + current seed are already applied
      try {
        const check = await db.execute({
          sql: "SELECT name FROM migrations WHERE name = ? LIMIT 1",
          args: [marker],
        });
        if (check.rows.length > 0) {
          if (isLocalFile) {
            await db.execute("PRAGMA foreign_keys = ON");
          }
          return;
        }
      } catch {
        // migrations table does not exist yet -> run full initialization below
      }

      if (isLocalFile) {
        await db.executeMultiple(`
          PRAGMA journal_mode = WAL;
          PRAGMA foreign_keys = ON;
          PRAGMA busy_timeout = 5000;
        `);
      }

      await db.executeMultiple(`
        CREATE TABLE IF NOT EXISTS migrations (
          name TEXT PRIMARY KEY,
          applied_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS questions (
          id TEXT PRIMARY KEY,
          category TEXT NOT NULL CHECK (category IN ('TWK', 'TIU', 'TKP')),
          subtopic TEXT NOT NULL,
          source_tag TEXT NOT NULL,
          prompt TEXT NOT NULL,
          options_json TEXT NOT NULL CHECK (json_valid(options_json)),
          explanation TEXT NOT NULL,
          verified INTEGER NOT NULL DEFAULT 1,
          active INTEGER NOT NULL DEFAULT 1,
          created_at TEXT NOT NULL
        );

        CREATE INDEX IF NOT EXISTS idx_questions_cat_active
          ON questions(category, active);

        CREATE TABLE IF NOT EXISTS question_reports (
          id TEXT PRIMARY KEY,
          question_id TEXT NOT NULL,
          reason TEXT NOT NULL,
          created_at TEXT NOT NULL
        );

        CREATE INDEX IF NOT EXISTS idx_reports_qid
          ON question_reports(question_id);

        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          email TEXT NOT NULL UNIQUE,
          name TEXT NOT NULL,
          password_hash TEXT NOT NULL DEFAULT '',
          google_id TEXT NOT NULL DEFAULT '',
          avatar_url TEXT NOT NULL DEFAULT '',
          progress_json TEXT NOT NULL DEFAULT '',
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        );

        CREATE INDEX IF NOT EXISTS idx_users_google_id
          ON users(google_id) WHERE google_id <> '';

        CREATE TABLE IF NOT EXISTS sessions (
          token_hash TEXT PRIMARY KEY,
          user_id TEXT NOT NULL,
          expires_at TEXT NOT NULL,
          created_at TEXT NOT NULL
        );

        CREATE INDEX IF NOT EXISTS idx_sessions_user_id
          ON sessions(user_id);
      `);

      await seedQuestionsIfNeeded(db, allSeed, marker);
    })().catch((err) => {
      // Allow retry on subsequent requests if transient connection error occurs
      readyPromise = null;
      throw err;
    });
  }
  await readyPromise;
  return db;
}

export async function seedQuestionsIfNeeded(
  db: Client,
  allSeed: Question[] = getAllSeedQuestions(),
  marker?: string
): Promise<number> {
  const now = new Date().toISOString();
  const stmts: InStatement[] = [];
  // Eight parameters per row. Keep each statement below 999 parameters.
  for (let offset = 0; offset < allSeed.length; offset += 100) {
    const chunk = allSeed.slice(offset, offset + 100);
    const values = chunk.map(() => "(?, ?, ?, ?, ?, ?, ?, 1, 1, ?)").join(",");
    stmts.push({
      sql: `INSERT INTO questions (
              id, category, subtopic, source_tag, prompt, options_json, explanation, verified, active, created_at
            ) VALUES ${values}
            ON CONFLICT(id) DO UPDATE SET
              category = excluded.category,
              subtopic = excluded.subtopic,
              source_tag = excluded.source_tag,
              prompt = excluded.prompt,
              options_json = excluded.options_json,
              explanation = excluded.explanation`,
      args: chunk.flatMap(q => [
        q.id, q.category, q.subtopic, q.sourceTag, q.prompt,
        JSON.stringify(q.options), q.explanation, now,
      ]),
    });
  }
  if (marker) {
    stmts.push({
      sql: "INSERT OR REPLACE INTO migrations (name, applied_at) VALUES (?, ?)",
      args: [marker, now],
    });
  }
  // Commit all questions and the marker atomically.
  if (stmts.length) await db.batch(stmts, "write");
  return allSeed.length;
}
