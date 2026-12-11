"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { unlockAudio } from "@/lib/sfx";
import { applyTheme, loadTheme } from "@/lib/theme";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  warm: boolean;
}

export function AmbientField() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isFocusRoute =
    pathname.startsWith("/drill") ||
    pathname.startsWith("/tryout") ||
    pathname.startsWith("/auth");

  useEffect(() => {
    // Hydrate persisted theme immediately on mount
    applyTheme(loadTheme());

    // Unlock Web Audio on first user touch/click (iOS Safari requirement)
    const onFirstGesture = () => unlockAudio();
    window.addEventListener("touchstart", onFirstGesture, { passive: true, once: true });
    window.addEventListener("pointerdown", onFirstGesture, { passive: true, once: true });
    window.addEventListener("click", onFirstGesture, { passive: true, once: true });
    return () => {
      window.removeEventListener("touchstart", onFirstGesture);
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("click", onFirstGesture);
    };
  }, []);

  useEffect(() => {
    if (isFocusRoute) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = Math.min(38, Math.max(20, Math.floor((width * height) / 26000)));
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.8 + Math.random() * 2.2,
      warm: i % 4 === 0,
    }));

    const pointer = { x: -999, y: -999 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onPointerLeave = () => {
      pointer.x = -999;
      pointer.y = -999;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    let raf = 0;

    const drawFrame = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      ctx.clearRect(0, 0, width, height);

      const dotPrimary = dark ? "rgba(235, 226, 210, 0.22)" : "rgba(38, 56, 94, 0.17)";
      const dotWarm = dark ? "rgba(242, 166, 73, 0.42)" : "rgba(219, 108, 44, 0.32)";
      const lineBase = dark ? [242, 166, 73] : [38, 56, 94];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduced) {
          // Gentle antigravity pointer repulsion
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 115) {
            const force = (1 - dist / 115) * 0.45;
            p.x += (dx / dist) * force * 2.2;
            p.y += (dy / dist) * force * 2.2;
          }

          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;
        }

        // Subtle constellation links
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 110) {
            const alpha = (1 - d / 110) * (dark ? 0.14 : 0.09);
            ctx.strokeStyle = `rgba(${lineBase[0]}, ${lineBase[1]}, ${lineBase[2]}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = p.warm ? dotWarm : dotPrimary;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced && !document.hidden) {
        raf = window.requestAnimationFrame(drawFrame);
      }
    };

    const onVisibility = () => {
      if (!document.hidden && !reduced) {
        cancelAnimationFrame(raf);
        raf = window.requestAnimationFrame(drawFrame);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    drawFrame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [isFocusRoute]);

  if (isFocusRoute) {
    return (
      <div
        aria-hidden="true"
        className="dot-paper-bg pointer-events-none fixed inset-0 -z-10"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}
