"use client";

import { OyenPuppet } from "./OyenPuppet";

export type OyenMood = "hero" | "barbar" | "tiu" | "begadang" | "asn";

interface OyenAvatarProps {
  mood: OyenMood;
  size?: number;
  bounceKey?: number;
  streak?: number;
  frameless?: boolean;
  interactive?: boolean;
  className?: string;
}

export function OyenAvatar({
  mood,
  size = 96,
  bounceKey = 0,
  streak = 0,
  className = "",
}: OyenAvatarProps) {
  return (
    <div className={className}>
      <OyenPuppet
        mood={mood}
        size={size}
        bounceKey={bounceKey}
        streak={streak}
      />
    </div>
  );
}
