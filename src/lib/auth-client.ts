import type { UserProgress } from "./store";

export interface ClientUser {
  id: string;
  email: string;
  name: string;
  avatarUrl: string;
  provider: "google" | "email" | "both";
  createdAt: string;
}

export interface SessionState {
  user: ClientUser | null;
  googleEnabled: boolean;
}

let cachedSession: SessionState | null = null;
let syncTimer: ReturnType<typeof setTimeout> | null = null;
let inFlightSession: Promise<{
  state: SessionState;
  progress: Partial<UserProgress> | null;
}> | null = null;

export function getCachedUser(): ClientUser | null {
  return cachedSession?.user ?? null;
}

export function setCachedSession(next: SessionState): void {
  const prev = cachedSession;
  cachedSession = next;
  const changed =
    prev?.user?.id !== next.user?.id ||
    prev?.user?.name !== next.user?.name ||
    prev?.googleEnabled !== next.googleEnabled;
  if (changed && typeof window !== "undefined") {
    window.dispatchEvent(new Event("oyen-auth-updated"));
  }
}

export async function fetchSession(
  onServerProgress?: (prog: Partial<UserProgress>) => void
): Promise<SessionState> {
  try {
    if (!inFlightSession) {
      inFlightSession = (async () => {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        if (!res.ok) throw new Error("me failed");
        const data = (await res.json()) as {
          user?: ClientUser | null;
          progress?: Partial<UserProgress> | null;
          googleEnabled?: boolean;
        };
        const state: SessionState = {
          user: data.user ?? null,
          googleEnabled: Boolean(data.googleEnabled),
        };
        setCachedSession(state);
        return { state, progress: data.progress ?? null };
      })().finally(() => {
        inFlightSession = null;
      });
    }

    const { state, progress } = await inFlightSession;
    if (state.user && progress && onServerProgress) {
      onServerProgress(progress);
    }
    return state;
  } catch {
    return cachedSession ?? { user: null, googleEnabled: false };
  }
}

export function scheduleProgressSync(progress: UserProgress): void {
  if (typeof window === "undefined") return;
  if (!cachedSession?.user) return;
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    fetch("/api/auth/progress", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(progress),
      keepalive: true,
    }).catch(() => {});
  }, 500);
}

export async function logoutClient(): Promise<void> {
  if (syncTimer) {
    clearTimeout(syncTimer);
    syncTimer = null;
  }
  await fetch("/api/auth/logout", { method: "POST" });
  setCachedSession({
    user: null,
    googleEnabled: cachedSession?.googleEnabled ?? false,
  });
}

export async function deleteAccountClient(): Promise<boolean> {
  if (syncTimer) {
    clearTimeout(syncTimer);
    syncTimer = null;
  }
  const res = await fetch("/api/auth/account", { method: "DELETE" });
  if (!res.ok) return false;
  setCachedSession({
    user: null,
    googleEnabled: cachedSession?.googleEnabled ?? false,
  });
  return true;
}
