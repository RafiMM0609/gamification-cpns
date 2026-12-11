let ctx: AudioContext | null = null;
let unlocked = false;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtor) return null;
  if (!ctx) ctx = new AudioCtor();
  return ctx;
}

/**
 * Unlock Web Audio on iOS Safari / mobile browsers on the very first user gesture.
 */
export function unlockAudio(): void {
  const audio = getCtx();
  if (!audio) return;
  if (audio.state === "suspended") {
    audio.resume().catch(() => {});
  }
  if (!unlocked) {
    try {
      const buf = audio.createBuffer(1, 1, 22050);
      const src = audio.createBufferSource();
      src.buffer = buf;
      src.connect(audio.destination);
      src.start(0);
      unlocked = true;
    } catch {
      // Ignore
    }
  }
}

function scheduleNotes(
  audio: AudioContext,
  freqs: number[],
  duration: number,
  type: OscillatorType,
  gainVal: number
) {
  try {
    const now = audio.currentTime + 0.005;
    freqs.forEach((f, idx) => {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      const start = now + idx * 0.065;
      osc.type = type;
      osc.frequency.setValueAtTime(f, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(gainVal, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(start);
      osc.stop(start + duration + 0.03);
    });
  } catch {
    // Ignore audio errors
  }
}

function playSequence(
  freqs: number[],
  duration = 0.11,
  type: OscillatorType = "triangle",
  gainVal = 0.2
) {
  const audio = getCtx();
  if (!audio) return;
  if (audio.state === "suspended") {
    audio
      .resume()
      .then(() => scheduleNotes(audio, freqs, duration, type, gainVal))
      .catch(() => {});
    return;
  }
  scheduleNotes(audio, freqs, duration, type, gainVal);
}

export const sfx = {
  click(enabled: boolean) {
    if (!enabled) return;
    playSequence([480], 0.06, "sine", 0.14);
  },
  correct(enabled: boolean, combo = 1) {
    if (!enabled) return;
    const boost = Math.min(combo, 6) * 35;
    playSequence([523.25, 659.25 + boost, 783.99 + boost], 0.13, "triangle", 0.22);
  },
  wrong(enabled: boolean) {
    if (!enabled) return;
    playSequence([240, 180], 0.15, "sawtooth", 0.13);
  },
  chargeTick(enabled: boolean, pct: number) {
    if (!enabled) return;
    playSequence([320 + pct * 4], 0.05, "sine", 0.12);
  },
  unlock(enabled: boolean) {
    if (!enabled) return;
    playSequence([523.25, 659.25, 783.99, 1046.5], 0.16, "triangle", 0.24);
  },
  comboFanfare(enabled: boolean) {
    if (!enabled) return;
    playSequence(
      [523.25, 659.25, 783.99, 1046.5, 1318.5],
      0.15,
      "triangle",
      0.25
    );
  },
};
