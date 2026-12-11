"use client";

import { useEffect, useRef, useState } from "react";
import type { OyenMood } from "./OyenAvatar";

interface OyenPuppetProps {
  mood: OyenMood;
  size: number;
  bounceKey: number;
  streak?: number;
}

/**
 * 15-Layer Modular React + CSS/JS Puppet using the exact sliced Oyen parts.
 * - Zero watermark / zero splash screen
 * - Real-time pupil & subtle head tracking (mouse hover + mobile tap)
 * - Escalating streak poses: x1 (warm cheer) -> x2 (hype bounce) -> x3 (Mode Barbar double-arm + turbo tail) -> x4+ (Unstoppable Peci Garuda!)
 */
export function OyenPuppet({
  mood,
  size,
  bounceKey,
  streak = 0,
}: OyenPuppetProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [look, setLook] = useState({ x: 0, y: 0 }); // -1..+1
  const [jumping, setJumping] = useState(false);

  // Trigger squash-and-stretch jump when bounceKey increments
  useEffect(() => {
    if (bounceKey <= 0) return;
    setJumping(true);
    const t = setTimeout(() => setJumping(false), 740);
    return () => clearTimeout(t);
  }, [bounceKey]);

  // Real-time pointer/tap tracking + autonomous glance left/right
  useEffect(() => {
    let lastInteraction = Date.now();

    const onPointer = (e: PointerEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      lastInteraction = Date.now();
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 240));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 240));
      setLook({ x: nx, y: ny });
    };

    const idleTimer = setInterval(() => {
      if (Date.now() - lastInteraction < 2800) return;
      const dir = Math.random() > 0.5 ? 0.75 : -0.75;
      setLook({ x: dir, y: (Math.random() - 0.5) * 0.35 });
      setTimeout(() => setLook({ x: 0, y: 0 }), 1100);
    }, 3800);

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    return () => {
      clearInterval(idleTimer);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  const scale = (size / 500) * 0.62;
  const pupilX = (look.x * 13).toFixed(1);
  const pupilY = (look.y * 9).toFixed(1);
  const headTilt = (look.x * 4.5).toFixed(1);

  const isBarbar = mood === "barbar";
  const isTiu = mood === "tiu";
  const isBegadang = mood === "begadang";
  const isAsn = mood === "asn";

  // Escalating streak tiers (ignored when dizzy/wrong or sleepy)
  const activeStreak = isTiu || isBegadang ? 0 : streak;
  const isStreak2 = activeStreak === 2;
  const isStreak3 = activeStreak === 3;
  const isStreak4Plus = activeStreak >= 4;

  const showPeci = isAsn || isStreak4Plus;
  const showHappyEyes = isBegadang || isAsn || isStreak4Plus;
  const showDizzyEyes = isTiu;
  const showNormalPupils = !showHappyEyes && !showDizzyEyes;
  const showPencil = !showPeci;
  const showAura = isStreak3 || isStreak4Plus;
  const bothArmsCheer = isStreak3 || isStreak4Plus || isAsn;
  const turboTail = isStreak3 || isStreak4Plus || isBarbar;

  const armAnimClass =
    isBarbar || isAsn || activeStreak >= 2
      ? "puppet-arm-hype"
      : isTiu
        ? "puppet-arm-dizzy"
        : "puppet-arm-idle";

  const bodyBounceClass = jumping
    ? "puppet-jump"
    : isStreak3 || isStreak4Plus
      ? "puppet-barbar-max"
      : isBarbar || isAsn || isStreak2
        ? "puppet-barbar"
        : "";

  return (
    <div
      ref={wrapRef}
      style={{ width: size, height: size }}
      className="oyen-frameless relative shrink-0 select-none overflow-visible"
    >
      {showAura && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-full blur-lg"
          style={{
            background: isStreak4Plus
              ? "radial-gradient(circle, oklch(78% 0.19 82 / 0.5) 0%, transparent 70%)"
              : "radial-gradient(circle, oklch(70% 0.21 48 / 0.45) 0%, transparent 70%)",
          }}
        />
      )}

      {/* Coordinate origin matching our verified 500x500 Rive Artboard (250, 305) */}
      <div
        className="pointer-events-none absolute left-1/2 top-[61%] [&_img]:max-w-none"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "0 0",
        }}
      >
        <div className={bodyBounceClass}>
          {/* 1. Back Pencil (z-back) */}
          {showPencil && (
            <img
              src="/mascot/parts/pencil.png"
              alt=""
              draggable={false}
              style={{
                position: "absolute",
                left: 115 - 63,
                top: -68 - 120,
                width: 126,
                height: 241,
                transform: "rotate(39deg) scale(1.15)",
              }}
            />
          )}

          {/* 2. Wagging Tail (Turbo on Streak x3+!) */}
          <div
            className={turboTail ? "puppet-tail-turbo" : "puppet-tail"}
            style={{
              position: "absolute",
              left: 96 - 21,
              top: 128 - 83,
              width: 216,
              height: 115,
            }}
          >
            <img
              src="/mascot/parts/tail.png"
              alt=""
              draggable={false}
              className="h-full w-full"
            />
          </div>

          {/* 3. Standing Feet */}
          <img
            src="/mascot/parts/foot_l.png"
            alt=""
            draggable={false}
            style={{
              position: "absolute",
              left: -72 - 51,
              top: 176 - 58,
              width: 103,
              height: 117,
            }}
          />
          <img
            src="/mascot/parts/foot_r.png"
            alt=""
            draggable={false}
            style={{
              position: "absolute",
              left: 72 - 51,
              top: 176 - 58,
              width: 103,
              height: 117,
            }}
          />

          {/* 4. Breathing Upper Body */}
          <div className="puppet-breathe">
            {/* Waving Right Arm (tucked behind torso sleeve) */}
            <div
              className={armAnimClass}
              style={{
                position: "absolute",
                left: 122 - 20,
                top: 28 - 132,
                width: 170,
                height: 178,
              }}
            >
              <img
                src="/mascot/parts/arm_wave.png"
                alt=""
                draggable={false}
                className="h-full w-full"
              />
            </div>

            {/* Left Arm (raises up in cheer at Streak x3+!) */}
            <div
              className={bothArmsCheer ? "puppet-arm-left-cheer" : ""}
              style={{
                position: "absolute",
                left: -126 - 109,
                top: 18 - 28,
                width: 140,
                height: 202,
              }}
            >
              <img
                src="/mascot/parts/arm_left.png"
                alt=""
                draggable={false}
                className="h-full w-full"
              />
            </div>

            {/* CPNS White Shirt + Tie + Lanyard Torso */}
            <img
              src="/mascot/parts/torso.png"
              alt=""
              draggable={false}
              style={{
                position: "absolute",
                left: -169,
                top: 42 - 147,
                width: 338,
                height: 294,
              }}
            />

            {/* Head Group (with look tilt / dizzy sway / sleepy nod) */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: -164,
                transform: `rotate(${headTilt}deg)`,
                transition: "transform 160ms ease-out",
              }}
            >
              <div
                className={
                  isTiu
                    ? "puppet-dizzy-head"
                    : isBegadang
                      ? "puppet-sleepy"
                      : ""
                }
              >
                {/* Head Base (with blank white eye sockets) */}
                <img
                  src="/mascot/parts/head.png"
                  alt="Oyen"
                  draggable={false}
                  style={{
                    position: "absolute",
                    left: 20 - 199,
                    top: -166,
                    width: 398,
                    height: 332,
                  }}
                />

                {/* Normal Tracking Pupils + Natural Blink */}
                {showNormalPupils && (
                  <div
                    className="puppet-blink"
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 26,
                      transform: `translate(${pupilX}px, ${pupilY}px)`,
                      transition: "transform 120ms ease-out",
                    }}
                  >
                    <img
                      src="/mascot/parts/pupil_l.png"
                      alt=""
                      draggable={false}
                      style={{
                        position: "absolute",
                        left: -69 - 23,
                        top: -29,
                        width: 46,
                        height: 58,
                      }}
                    />
                    <img
                      src="/mascot/parts/pupil_r.png"
                      alt=""
                      draggable={false}
                      style={{
                        position: "absolute",
                        left: 70 - 23,
                        top: -29,
                        width: 46,
                        height: 58,
                      }}
                    />
                  </div>
                )}

                {/* Happy / Sleepy Curved Eyes */}
                {showHappyEyes && (
                  <div style={{ position: "absolute", left: 0, top: 26 }}>
                    <img
                      src="/mascot/parts/eye_happy_l.png"
                      alt=""
                      draggable={false}
                      style={{
                        position: "absolute",
                        left: -69 - 37,
                        top: -17,
                        width: 75,
                        height: 35,
                      }}
                    />
                    <img
                      src="/mascot/parts/eye_happy_r.png"
                      alt=""
                      draggable={false}
                      style={{
                        position: "absolute",
                        left: 70 - 37,
                        top: -17,
                        width: 75,
                        height: 35,
                      }}
                    />
                  </div>
                )}

                {/* Spinning Dizzy Spiral Eyes (Kena Soal TIU) */}
                {showDizzyEyes && (
                  <div style={{ position: "absolute", left: 0, top: 26 }}>
                    <img
                      src="/mascot/parts/eye_dizzy_l.png"
                      alt=""
                      draggable={false}
                      className="puppet-spin-cw"
                      style={{
                        position: "absolute",
                        left: -69 - 36,
                        top: -33,
                        width: 73,
                        height: 67,
                      }}
                    />
                    <img
                      src="/mascot/parts/eye_dizzy_r.png"
                      alt=""
                      draggable={false}
                      className="puppet-spin-ccw"
                      style={{
                        position: "absolute",
                        left: 70 - 36,
                        top: -33,
                        width: 72,
                        height: 67,
                      }}
                    />
                  </div>
                )}

                {/* Indonesian Peci Garuda Hat (Lolos ASN) */}
                {showPeci && (
                  <img
                    src="/mascot/parts/peci.png"
                    alt=""
                    draggable={false}
                    style={{
                      position: "absolute",
                      left: -91,
                      top: -132 - 66,
                      width: 182,
                      height: 132,
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
