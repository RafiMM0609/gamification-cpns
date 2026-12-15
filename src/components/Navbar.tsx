"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Flame,
  Home,
  LogIn,
  LogOut,
  Moon,
  Settings2,
  ShieldAlert,
  Sun,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import {
  fetchSession,
  getCachedUser,
  logoutClient,
  type ClientUser,
} from "@/lib/auth-client";
import { sfx, unlockAudio } from "@/lib/sfx";
import {
  hydrateServerProgress,
  loadProgress,
  saveProgress,
  type UserProgress,
} from "@/lib/store";
import { applyTheme, loadTheme, type AppTheme } from "@/lib/theme";

function getGreeting(hour: number): string {
  if (hour >= 4 && hour < 11) return "Selamat pagi";
  if (hour >= 11 && hour < 15) return "Selamat siang";
  if (hour >= 15 && hour < 18) return "Selamat sore";
  return "Selamat malam";
}

export function Navbar() {
  const pathname = usePathname();
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [user, setUser] = useState<ClientUser | null>(null);
  const [theme, setTheme] = useState<AppTheme>("light");
  const [greeting, setGreeting] = useState("Selamat belajar");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const isFocusRoute =
    pathname.startsWith("/drill") ||
    pathname.startsWith("/sprint") ||
    pathname.startsWith("/tryout") ||
    pathname.startsWith("/auth");

  useEffect(() => {
    fetchSession((serverProg) => {
      hydrateServerProgress(serverProg);
    }).then((s) => setUser(s.user));
  }, []);

  useEffect(() => {
    const sync = () => setProgress(loadProgress());
    const syncTheme = () => setTheme(loadTheme());
    const syncCachedAuth = () => setUser(getCachedUser());
    sync();
    syncTheme();
    setGreeting(getGreeting(new Date().getHours()));
    window.addEventListener("oyen-progress-updated", sync);
    window.addEventListener("oyen-theme-updated", syncTheme);
    window.addEventListener("oyen-auth-updated", syncCachedAuth);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("oyen-progress-updated", sync);
      window.removeEventListener("oyen-theme-updated", syncTheme);
      window.removeEventListener("oyen-auth-updated", syncCachedAuth);
      window.removeEventListener("storage", sync);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onOutside = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("pointerdown", onOutside);
    return () => window.removeEventListener("pointerdown", onOutside);
  }, [menuOpen]);

  if (isFocusRoute) return null;

  const toggleSfx = () => {
    if (!progress) return;
    unlockAudio();
    const nextEnabled = !progress.sfxEnabled;
    const next = { ...progress, sfxEnabled: nextEnabled };
    saveProgress(next);
    setProgress(next);
    if (nextEnabled) sfx.correct(true, 1);
    window.dispatchEvent(new Event("oyen-progress-updated"));
  };

  const toggleTheme = () => {
    const next: AppTheme = theme === "light" ? "dark" : "light";
    setTheme(next);
    applyTheme(next);
  };

  const navItems = [
    { href: "/", label: "Misi", icon: Home },
    { href: "/tryout", label: "Tryout CAT", icon: Timer },
    { href: "/vault", label: "Vault", icon: ShieldAlert },
    { href: "/profil", label: "Profil", icon: Trophy },
  ];

  return (
    <>
      {/* Sketsa 03: Transparent Greeting + Clean Stats + Quick Settings Popover */}
      <header className="sticky top-0 z-30 bg-[var(--bg-canvas)]/75 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-3 px-4">
          <Link href="/" className="flex flex-col leading-tight">
            <span className="text-[11px] font-bold text-[var(--ink-muted)]">
              {greeting}
            </span>
            <span className="max-w-[150px] truncate text-sm font-black tracking-tight text-[var(--ink)]">
              {user ? user.name : "Pejuang NIP"}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors ${
                    active
                      ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                  {item.href === "/vault" &&
                    (progress?.vaultIds.length ?? 0) > 0 && (
                      <span className="rounded-full bg-[var(--accent-red)] px-1.5 py-0.5 text-[10px] text-white">
                        {progress?.vaultIds.length}
                      </span>
                    )}
                </Link>
              );
            })}
          </nav>

          {/* Clean Frameless Stats + Single Quick Menu Button */}
          <div className="relative flex items-center gap-3.5" ref={menuRef}>
            <div className="flex items-center gap-3 text-xs font-black tabular-nums">
              <span
                className="inline-flex items-center gap-1 text-[var(--accent-orange)]"
                title="Streak harian"
              >
                <Flame className="h-4 w-4 fill-current" />
                {progress?.streak ?? 0}
              </span>
              <span
                className="inline-flex items-center gap-1 text-[var(--accent-green)]"
                title="Total XP"
              >
                <Zap className="h-4 w-4 fill-current" />
                {progress?.xp ?? 0}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Pengaturan cepat"
              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                menuOpen
                  ? "border-[var(--primary)] bg-[var(--surface)] text-[var(--ink)]"
                  : "border-[var(--line)] bg-[var(--surface)]/75 text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              <Settings2 className="h-4 w-4" />
            </button>

            {menuOpen && (
              <div className="animate-spring-pop absolute right-0 top-11 z-40 w-52 rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)] p-2 shadow-xl">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-bold text-[var(--ink)] hover:bg-[var(--surface-warm)]"
                >
                  <span className="inline-flex items-center gap-2">
                    {theme === "light" ? (
                      <Moon className="h-4 w-4 text-[var(--ink-muted)]" />
                    ) : (
                      <Sun className="h-4 w-4 text-[var(--accent-orange)]" />
                    )}
                    Tema
                  </span>
                  <span className="text-[11px] font-extrabold text-[var(--ink-muted)]">
                    {theme === "light" ? "Keki" : "Obsidian"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={toggleSfx}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-bold text-[var(--ink)] hover:bg-[var(--surface-warm)]"
                >
                  <span className="inline-flex items-center gap-2">
                    {progress?.sfxEnabled !== false ? (
                      <Volume2 className="h-4 w-4 text-[var(--accent-green)]" />
                    ) : (
                      <VolumeX className="h-4 w-4 text-[var(--ink-muted)]" />
                    )}
                    Efek Suara
                  </span>
                  <span className="text-[11px] font-extrabold text-[var(--ink-muted)]">
                    {progress?.sfxEnabled !== false ? "Aktif" : "Mute"}
                  </span>
                </button>

                <div className="my-1.5 h-px bg-[var(--line)]" />

                {user ? (
                  <button
                    type="button"
                    onClick={async () => {
                      await logoutClient();
                      setUser(null);
                      setMenuOpen(false);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-bold text-[var(--accent-red)] hover:bg-[var(--surface-warm)]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <LogOut className="h-4 w-4" />
                      Keluar Akun
                    </span>
                  </button>
                ) : (
                  <Link
                    href="/auth"
                    onClick={() => setMenuOpen(false)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-extrabold text-[var(--primary)] hover:bg-[var(--surface-warm)]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <LogIn className="h-4 w-4" />
                      Masuk / Daftar
                    </span>
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-[var(--line)] bg-[var(--surface)]/95 px-2 py-1.5 backdrop-blur md:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center gap-0.5 rounded-xl py-1 text-[11px] font-extrabold ${
                active
                  ? "text-[var(--accent-orange)]"
                  : "text-[var(--ink-muted)]"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
              {item.href === "/vault" &&
                (progress?.vaultIds.length ?? 0) > 0 && (
                  <span className="absolute right-4 top-1 h-2 w-2 rounded-full bg-[var(--accent-red)]" />
                )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
