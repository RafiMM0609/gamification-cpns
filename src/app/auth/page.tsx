"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { OyenAvatar, type OyenMood } from "@/components/OyenAvatar";
import { fetchSession, setCachedSession, type ClientUser } from "@/lib/auth-client";
import { sfx } from "@/lib/sfx";
import {
  hydrateServerProgress,
  loadProgress,
  type UserProgress,
} from "@/lib/store";

const ERROR_MESSAGES: Record<string, string> = {
  google_not_configured:
    "Google OAuth belum dikonfigurasi di server. Isi GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET di .env.local dulu.",
  google_denied: "Login Google dibatalkan.",
  google_invalid_state: "Sesi login Google kedaluwarsa. Coba lagi.",
  google_failed: "Gagal memverifikasi akun Google. Coba lagi.",
};

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.28a12 12 0 0 0 0 10.8l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.6l4 3.1C6.23 6.86 8.88 4.75 12 4.75z"
      />
    </svg>
  );
}

function AuthPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab =
    searchParams.get("tab") === "register" ? "register" : "login";
  const queryErr = searchParams.get("error");

  const [tab, setTab] = useState<"login" | "register">(initialTab);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(
    queryErr ? ERROR_MESSAGES[queryErr] || "Gagal autentikasi." : null
  );
  const [googleEnabled, setGoogleEnabled] = useState(true);
  const [oyenMood, setOyenMood] = useState<OyenMood>("hero");
  const [bounceKey, setBounceKey] = useState(0);

  useEffect(() => {
    fetchSession().then((s) => {
      setGoogleEnabled(s.googleEnabled);
      if (s.user) router.replace("/profil");
    });
  }, [router]);

  const switchTab = (next: "login" | "register") => {
    setTab(next);
    setError(null);
    setOyenMood("hero");
    setBounceKey((k) => k + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const localProgress = loadProgress();
      const endpoint =
        tab === "register" ? "/api/auth/register" : "/api/auth/login";
      const payload =
        tab === "register"
          ? { name, email, password, localProgress }
          : { email, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        user?: ClientUser;
        progress?: Partial<UserProgress> | null;
        error?: string;
      };

      if (!res.ok || !data.user) {
        setError(data.error || "Terjadi kesalahan. Coba lagi.");
        setOyenMood("tiu");
        setBounceKey((k) => k + 1);
        sfx.wrong(localProgress.sfxEnabled);
        return;
      }

      setCachedSession({ user: data.user, googleEnabled });
      if (data.progress) {
        hydrateServerProgress(data.progress);
      }

      setOyenMood("asn");
      setBounceKey((k) => k + 1);
      sfx.comboFanfare(localProgress.sfxEnabled);
      router.push("/");
      router.refresh();
    } catch {
      setError("Koneksi gagal. Pastikan server aktif.");
      setOyenMood("tiu");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-40px)] max-w-md flex-col justify-center gap-4 py-4">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali
        </Link>
        <span className="text-xs font-extrabold text-[var(--ink-muted)]">
          Oyen CPNS
        </span>
      </div>

      {/* Form-Reactive Frameless Oyen */}
      <div className="flex flex-col items-center text-center">
        <OyenAvatar
          mood={oyenMood}
          size={112}
          bounceKey={bounceKey}
          frameless
        />
        <h1 className="mt-1 text-xl font-black tracking-tight text-[var(--ink)]">
          {tab === "register" ? "Buat Akun Pejuang NIP" : "Masuk ke Oyen CPNS"}
        </h1>
        <p className="mt-0.5 text-xs font-semibold text-[var(--ink-muted)]">
          {tab === "register"
            ? "Simpan XP, streak, dan riwayat Tryout CAT di semua perangkat."
            : "Lanjutkan progres pangkat dan Mistake Vault-mu."}
        </p>
      </div>

      {/* Auth Card */}
      <div className="rounded-3xl border-2 border-[var(--line)] bg-[var(--surface)]/95 p-5 shadow-sm backdrop-blur-xs">
        {/* Mode Switch Tabs */}
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[var(--surface-warm)] p-1">
          <button
            type="button"
            onClick={() => switchTab("login")}
            className={`rounded-xl py-2 text-xs font-extrabold transition-colors ${
              tab === "login"
                ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => switchTab("register")}
            className={`rounded-xl py-2 text-xs font-extrabold transition-colors ${
              tab === "register"
                ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            Daftar Baru
          </button>
        </div>

        {/* Google OAuth Button */}
        <div className="mt-4">
          <a
            href="/api/auth/google"
            className="btn-3d btn-neutral flex w-full items-center justify-center gap-2.5 rounded-2xl py-2.5 text-sm font-extrabold"
          >
            <GoogleMark />
            <span>
              {tab === "register"
                ? "Daftar dengan Google"
                : "Masuk dengan Google"}
            </span>
          </a>
          {!googleEnabled && (
            <p className="mt-1.5 text-center text-[11px] font-semibold text-[var(--ink-muted)]">
              Butuh <code className="font-mono">GOOGLE_CLIENT_ID</code> &amp;{" "}
              <code className="font-mono">GOOGLE_CLIENT_SECRET</code> di{" "}
              <code className="font-mono">.env.local</code> untuk mengaktifkan
              Google Auth.
            </p>
          )}
        </div>

        {/* Divider */}
        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-[var(--line)]" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--ink-muted)]">
            atau pakai email
          </span>
          <div className="h-px flex-1 bg-[var(--line)]" />
        </div>

        {error && (
          <div className="mb-3 flex items-start gap-2 rounded-2xl border border-[var(--accent-red)] bg-[var(--accent-red-soft)] px-3 py-2.5 text-xs font-bold text-[var(--accent-red-ink)]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {tab === "register" && (
            <div>
              <label
                htmlFor="auth-name"
                className="mb-1 block text-xs font-extrabold text-[var(--ink-muted)]"
              >
                Nama Lengkap
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
                <input
                  id="auth-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={60}
                  value={name}
                  onFocus={() => setOyenMood("hero")}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama panggilan atau lengkap"
                  className="w-full rounded-xl border-2 border-[var(--line)] bg-[var(--surface-warm)] py-2.5 pl-9 pr-3 text-sm font-semibold text-[var(--ink)] outline-none focus:border-[var(--primary)]"
                />
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="mb-1 block text-xs font-extrabold text-[var(--ink-muted)]"
            >
              Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
              <input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onFocus={() => setOyenMood("hero")}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="kamu@email.com"
                className="w-full rounded-xl border-2 border-[var(--line)] bg-[var(--surface-warm)] py-2.5 pl-9 pr-3 text-sm font-semibold text-[var(--ink)] outline-none focus:border-[var(--primary)]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="mb-1 block text-xs font-extrabold text-[var(--ink-muted)]"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
              <input
                id="auth-password"
                type={showPass ? "text" : "password"}
                required
                minLength={6}
                autoComplete={
                  tab === "register" ? "new-password" : "current-password"
                }
                value={password}
                onFocus={() => setOyenMood(showPass ? "hero" : "begadang")}
                onBlur={() => setOyenMood("hero")}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full rounded-xl border-2 border-[var(--line)] bg-[var(--surface-warm)] py-2.5 pl-9 pr-10 text-sm font-semibold text-[var(--ink)] outline-none focus:border-[var(--primary)]"
              />
              <button
                type="button"
                aria-label={showPass ? "Sembunyikan password" : "Lihat password"}
                onClick={() => {
                  const next = !showPass;
                  setShowPass(next);
                  setOyenMood(next ? "hero" : "begadang");
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                {showPass ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-3d btn-primary mt-1 flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-extrabold disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{tab === "register" ? "Daftar Sekarang" : "Masuk"}</span>
          </button>
        </form>
      </div>

      <Link
        href="/"
        className="text-center text-xs font-bold text-[var(--ink-muted)] hover:text-[var(--ink)]"
      >
        Lanjut tanpa akun (Mode Tamu)
      </Link>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="py-16 text-center text-sm font-bold text-[var(--ink-muted)]">
          Memuat halaman akun...
        </div>
      }
    >
      <AuthPageInner />
    </Suspense>
  );
}
