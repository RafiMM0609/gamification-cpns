import crypto from "node:crypto";
import { cookies } from "next/headers";
import { ensureDbReady } from "./db";

export const SESSION_COOKIE_NAME = "oyen_session";
export const GOOGLE_STATE_COOKIE_NAME = "oyen_google_state";
export const GOOGLE_PKCE_COOKIE_NAME = "oyen_google_pkce";
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatarUrl: string;
  provider: "google" | "email" | "both";
  createdAt: string;
}

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  if (!storedHash || !storedHash.includes(":")) return false;
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export function timingSafeEqualStr(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function hashToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

function mapUserRow(row: Record<string, unknown>): AuthUser {
  const hasPass = Boolean(String(row.password_hash || ""));
  const hasGoogle = Boolean(String(row.google_id || ""));
  const provider: AuthUser["provider"] =
    hasPass && hasGoogle ? "both" : hasGoogle ? "google" : "email";
  return {
    id: String(row.id),
    email: String(row.email),
    name: String(row.name),
    avatarUrl: String(row.avatar_url || ""),
    provider,
    createdAt: String(row.created_at),
  };
}

export function isGoogleOAuthConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim()
  );
}

export async function createSession(
  userId: string,
  isHttps = false
): Promise<string> {
  const db = await ensureDbReady();
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS).toISOString();

  // Opportunistically purge expired sessions for this user
  await db.execute({
    sql: `DELETE FROM sessions WHERE user_id = ? AND expires_at <= ?`,
    args: [userId, now.toISOString()],
  });

  await db.execute({
    sql: `INSERT INTO sessions (token_hash, user_id, expires_at, created_at)
          VALUES (?, ?, ?, ?)`,
    args: [tokenHash, userId, expiresAt, now.toISOString()],
  });

  const secureCookie =
    process.env.COOKIE_SECURE === "true" ||
    Boolean(process.env.NEXT_PUBLIC_APP_URL?.startsWith("https://")) ||
    isHttps;

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: secureCookie,
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });

  return rawToken;
}

export async function deleteUserAccount(userId: string): Promise<void> {
  const db = await ensureDbReady();
  await db.batch(
    [
      { sql: `DELETE FROM sessions WHERE user_id = ?`, args: [userId] },
      { sql: `DELETE FROM users WHERE id = ?`, args: [userId] },
    ],
    "write"
  );
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (rawToken) {
    const db = await ensureDbReady();
    await db.execute({
      sql: `DELETE FROM sessions WHERE token_hash = ?`,
      args: [hashToken(rawToken)],
    });
  }
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getCurrentSession(): Promise<{
  user: AuthUser;
  progressJson: string;
} | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  const db = await ensureDbReady();
  const tokenHash = hashToken(rawToken);
  const res = await db.execute({
    sql: `SELECT u.id, u.email, u.name, u.password_hash, u.google_id, u.avatar_url, u.progress_json, u.created_at, s.expires_at
          FROM sessions s
          JOIN users u ON u.id = s.user_id
          WHERE s.token_hash = ?`,
    args: [tokenHash],
  });

  const row = res.rows[0] as unknown as Record<string, unknown> | undefined;
  if (!row) return null;

  if (new Date(String(row.expires_at)).getTime() <= Date.now()) {
    await db.execute({
      sql: `DELETE FROM sessions WHERE token_hash = ?`,
      args: [tokenHash],
    });
    return null;
  }

  return {
    user: mapUserRow(row),
    progressJson: String(row.progress_json || ""),
  };
}

export async function registerEmailUser(params: {
  name: string;
  email: string;
  password: string;
  initialProgressJson?: string;
}): Promise<{ user: AuthUser; progressJson: string }> {
  const db = await ensureDbReady();
  const email = normalizeEmail(params.email);
  const name = params.name.trim();

  const existing = await db.execute({
    sql: `SELECT id FROM users WHERE email = ?`,
    args: [email],
  });
  if (existing.rows.length > 0) {
    throw new Error("EMAIL_EXISTS");
  }

  const id = crypto.randomBytes(16).toString("hex");
  const passwordHash = hashPassword(params.password);
  const now = new Date().toISOString();
  const progressJson = params.initialProgressJson || "";

  await db.execute({
    sql: `INSERT INTO users (id, email, name, password_hash, google_id, avatar_url, progress_json, created_at, updated_at)
          VALUES (?, ?, ?, ?, '', '', ?, ?, ?)`,
    args: [id, email, name, passwordHash, progressJson, now, now],
  });

  return {
    user: {
      id,
      email,
      name,
      avatarUrl: "",
      provider: "email",
      createdAt: now,
    },
    progressJson,
  };
}

export async function loginEmailUser(params: {
  email: string;
  password: string;
}): Promise<{ user: AuthUser; progressJson: string } | null> {
  const db = await ensureDbReady();
  const email = normalizeEmail(params.email);
  const res = await db.execute({
    sql: `SELECT id, email, name, password_hash, google_id, avatar_url, progress_json, created_at
          FROM users WHERE email = ?`,
    args: [email],
  });
  const row = res.rows[0] as unknown as Record<string, unknown> | undefined;
  if (!row) return null;

  const storedHash = String(row.password_hash || "");
  if (!storedHash || !verifyPassword(params.password, storedHash)) {
    return null;
  }

  return {
    user: mapUserRow(row),
    progressJson: String(row.progress_json || ""),
  };
}

export async function upsertGoogleUser(params: {
  googleId: string;
  email: string;
  name: string;
  avatarUrl: string;
}): Promise<{ user: AuthUser; progressJson: string }> {
  const db = await ensureDbReady();
  const email = normalizeEmail(params.email);
  const now = new Date().toISOString();

  // Check by google_id or email (seamless account linking!)
  const existingRes = await db.execute({
    sql: `SELECT id, email, name, password_hash, google_id, avatar_url, progress_json, created_at
          FROM users
          WHERE google_id = ? OR email = ?
          LIMIT 1`,
    args: [params.googleId, email],
  });

  const existing = existingRes.rows[0] as unknown as
    | Record<string, unknown>
    | undefined;

  if (existing) {
    const id = String(existing.id);
    const existingGoogleId = String(existing.google_id || "");

    if (existingGoogleId && existingGoogleId !== params.googleId) {
      throw new Error("GOOGLE_ID_MISMATCH");
    }

    const nextName = String(existing.name || params.name || email.split("@")[0]);
    const nextAvatar = params.avatarUrl || String(existing.avatar_url || "");

    if (!existingGoogleId) {
      // Prevent Pre-Account Takeover: clear unverified password_hash and revoke all existing sessions atomically
      await db.batch(
        [
          {
            sql: `UPDATE users
                  SET google_id = ?, password_hash = '', avatar_url = ?, name = ?, updated_at = ?
                  WHERE id = ?`,
            args: [params.googleId, nextAvatar, nextName, now, id],
          },
          {
            sql: `DELETE FROM sessions WHERE user_id = ?`,
            args: [id],
          },
        ],
        "write"
      );
      const updatedRow = {
        ...existing,
        google_id: params.googleId,
        password_hash: "",
        avatar_url: nextAvatar,
        name: nextName,
      };
      return {
        user: mapUserRow(updatedRow),
        progressJson: String(existing.progress_json || ""),
      };
    }

    await db.execute({
      sql: `UPDATE users
            SET google_id = ?, avatar_url = ?, name = ?, updated_at = ?
            WHERE id = ?`,
      args: [params.googleId, nextAvatar, nextName, now, id],
    });
    const updatedRow = {
      ...existing,
      google_id: params.googleId,
      avatar_url: nextAvatar,
      name: nextName,
    };
    return {
      user: mapUserRow(updatedRow),
      progressJson: String(existing.progress_json || ""),
    };
  }

  const id = crypto.randomBytes(16).toString("hex");
  const displayName = (params.name || email.split("@")[0]).trim().slice(0, 60);
  await db.execute({
    sql: `INSERT INTO users (id, email, name, password_hash, google_id, avatar_url, progress_json, created_at, updated_at)
          VALUES (?, ?, ?, '', ?, ?, '', ?, ?)`,
    args: [id, email, displayName, params.googleId, params.avatarUrl, now, now],
  });

  return {
    user: {
      id,
      email,
      name: displayName,
      avatarUrl: params.avatarUrl,
      provider: "google",
      createdAt: now,
    },
    progressJson: "",
  };
}

export async function saveUserProgressJson(
  userId: string,
  progressJson: string
): Promise<void> {
  const db = await ensureDbReady();
  await db.execute({
    sql: `UPDATE users SET progress_json = ?, updated_at = ? WHERE id = ?`,
    args: [progressJson, new Date().toISOString(), userId],
  });
}
