"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Gift, Sparkles } from "lucide-react";
import { sfx } from "@/lib/sfx";

const DAILY_TIPS = [
  "Pasal 24C UUD 1945: MK menguji UU terhadap UUD. MA menguji aturan di bawah UU!",
  "Trik TKP: selalu pilih jawaban yang proaktif, solutif, dan tetap taat prosedur.",
  "Trik TIU Deret: kalau selisih acak, cek pola selisih bertingkat atau lompat 1 angka!",
  "Bela Negara (Pasal 27 ayat 3) bagi ASN mencakup jaga data negara & lawan hoaks.",
  "Trik CAT BKN: kerjakan TKP atau soal pendek dulu biar mental langsung panas!",
];

const UNLOCK_COVERAGE = 55; // Sweet spot: ~5-6 solid swipes across the coupon

interface DailyScratchCardProps {
  claimed: boolean;
  sfxEnabled: boolean;
  onClaim: () => void;
}

export function DailyScratchCard({
  claimed,
  sfxEnabled,
  onClaim,
}: DailyScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scratchingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const checkCounterRef = useRef(0);
  const lastSoundPctRef = useRef(0);

  const [revealed, setRevealed] = useState(claimed);
  const [fading, setFading] = useState(false);
  const [percent, setPercent] = useState(claimed ? 100 : 0);

  const tip = DAILY_TIPS[new Date().getDate() % DAILY_TIPS.length];

  useEffect(() => {
    setRevealed(claimed);
    if (claimed) setPercent(100);
  }, [claimed]);

  // Paint realistic textured metallic silver coupon foil
  useEffect(() => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.globalCompositeOperation = "source-over";

    // Brushed metallic silver-champagne foil base
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#c5cbd4");
    grad.addColorStop(0.35, "#e2e6ec");
    grad.addColorStop(0.65, "#c9cfd8");
    grad.addColorStop(1, "#aeb6c2");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle diagonal foil sheen bands
    ctx.strokeStyle = "rgba(255,255,255,0.42)";
    ctx.lineWidth = 10;
    for (let x = -h; x < w + h; x += 38) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h, h);
      ctx.stroke();
    }

    // Subtle coupon metallic grain speckles
    ctx.fillStyle = "rgba(30, 38, 52, 0.08)";
    for (let i = 0; i < 160; i++) {
      const gx = (i * 73) % w;
      const gy = (i * 41) % h;
      ctx.fillRect(gx, gy, 2, 2);
    }

    // Inner dashed coupon border
    ctx.strokeStyle = "rgba(59, 66, 82, 0.25)";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.setLineDash([]);

    // Crisp coupon instructions
    ctx.fillStyle = "#2e3440";
    ctx.font = "800 14px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("GOSOK SEMUA AREA KUPON", w / 2, h / 2 - 9);
    ctx.fillStyle = "#4c566a";
    ctx.font = "700 11px system-ui, -apple-system, sans-serif";
    ctx.fillText("BONUS HARIAN +25 XP & TIP CAT", w / 2, h / 2 + 11);
  }, [revealed]);

  // True area-based coverage measurement across the entire foil
  const measureCoverage = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const img = ctx.getImageData(0, 0, w, h).data;
    let total = 0;
    let cleared = 0;
    // Sample every 6px horizontally & vertically for fast 60fps check
    for (let y = 8; y < h - 8; y += 6) {
      for (let x = 8; x < w - 8; x += 6) {
        total += 1;
        const alpha = img[(y * w + x) * 4 + 3];
        if (alpha < 40) cleared += 1;
      }
    }
    return total > 0 ? Math.round((cleared / total) * 100) : 0;
  };

  const getCanvasPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const scratchTo = (clientX: number, clientY: number) => {
    if (revealed || fading) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const pt = getCanvasPoint(clientX, clientY);
    if (!pt) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 34; // Smooth coin width — satisfying without leaving stubborn strips

    if (lastPtRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 17, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPtRef.current = pt;

    checkCounterRef.current += 1;
    if (checkCounterRef.current % 3 === 0) {
      const cov = measureCoverage(ctx, canvas.width, canvas.height);
      const displayPct = Math.min(
        100,
        Math.round((cov / UNLOCK_COVERAGE) * 100)
      );
      setPercent(displayPct);

      // Subtle rising metallic chime only when NEW area is cleared
      if (displayPct >= lastSoundPctRef.current + 12) {
        lastSoundPctRef.current = displayPct;
        sfx.chargeTick(sfxEnabled, displayPct);
      }

      if (cov >= UNLOCK_COVERAGE) {
        setFading(true);
        setPercent(100);
        sfx.comboFanfare(sfxEnabled);
        setTimeout(() => {
          setRevealed(true);
          setFading(false);
          onClaim();
        }, 320);
      }
    }
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)]/90 p-3.5 backdrop-blur-xs">
      <div className="mb-2 flex items-center justify-between text-xs font-extrabold">
        <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
          <Gift className="h-4 w-4 text-[var(--accent-orange)]" />
          Kupon Gosok Harian Oyen
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--ink-muted)] tabular-nums">
          {revealed ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-green)]" />
              Diklaim hari ini
            </>
          ) : percent > 0 ? (
            `Tergosok ${percent}%`
          ) : (
            "+25 XP + Tip CAT"
          )}
        </span>
      </div>

      {/* Physical Coupon Ticket Container with Left & Right Notches */}
      <div className="relative h-[106px] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface-warm)]">
        {/* Ticket side notches */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-2.5 top-1/2 z-20 h-5 w-5 -translate-y-1/2 rounded-full border border-[var(--line)] bg-[var(--surface)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2.5 top-1/2 z-20 h-5 w-5 -translate-y-1/2 rounded-full border border-[var(--line)] bg-[var(--surface)]"
        />

        {/* Underlying Prize Content */}
        <div className="flex h-full flex-col justify-center px-6 text-center">
          <div className="inline-flex items-center justify-center gap-1 text-xs font-black text-[var(--accent-green-ink)]">
            <Sparkles className="h-3.5 w-3.5" /> +25 XP Bonus Harian!
          </div>
          <p className="mt-1 text-xs font-semibold leading-snug text-[var(--ink)]">
            {tip}
          </p>
        </div>

        {/* Real Area-Tracked Scratchable Foil Canvas */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            width={380}
            height={106}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              scratchingRef.current = true;
              lastPtRef.current = null;
              scratchTo(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!scratchingRef.current) return;
              scratchTo(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              scratchingRef.current = false;
              lastPtRef.current = null;
            }}
            onPointerCancel={() => {
              scratchingRef.current = false;
              lastPtRef.current = null;
            }}
            className={`absolute inset-0 z-10 h-full w-full cursor-pointer touch-none transition-opacity duration-300 ${
              fading ? "opacity-0" : "opacity-100"
            }`}
          />
        )}
      </div>

      {/* Live solid single-hue scratch progress bar while scratching */}
      {!revealed && (
        <div className="mt-2.5 flex items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bar-track)]">
            <div
              className="bar-solid h-full rounded-full transition-[width] duration-150"
              style={{ width: `${percent}%` }}
            />
          </div>
          <span className="text-[10.5px] font-bold text-[var(--ink-muted)]">
            {percent === 0
              ? "Gosok merata seluruh area"
              : percent < 75
                ? "Gosok terus..."
                : "Dikit lagi!"}
          </span>
        </div>
      )}
    </div>
  );
}
