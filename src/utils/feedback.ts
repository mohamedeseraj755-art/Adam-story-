let audioCtx: AudioContext | null = null;
let confettiCallback: ((origin?: { x: number; y: number }) => void) | null = null;
let soundEnabled = true;

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function registerConfettiHandler(fn: ((origin?: { x: number; y: number }) => void) | null): void {
  confettiCallback = fn;
}

export function triggerConfetti(origin?: { x: number; y: number }): void {
  if (typeof window === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  confettiCallback?.(origin);
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || !soundEnabled) return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', startOffset = 0, volume = 0.08): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playChime(): void {
  playTone(587.33, 0.18, 'triangle', 0, 0.09); // D5
  playTone(880, 0.28, 'sine', 0.07, 0.08); // A5
}

export function playStarSound(): void {
  playTone(523.25, 0.15, 'triangle', 0, 0.08); // C5
  playTone(659.25, 0.16, 'triangle', 0.08, 0.08); // E5
  playTone(783.99, 0.22, 'sine', 0.16, 0.09); // G5
  playTone(1046.5, 0.36, 'sine', 0.24, 0.08); // C6
}

export function playVictoryFanfare(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notes.forEach((n, idx) => {
    playTone(n, idx === notes.length - 1 ? 0.52 : 0.18, 'triangle', idx * 0.09, 0.085);
  });
}

export function playSoftTryAgain(): void {
  playTone(261.63, 0.14, 'sine', 0, 0.06);
  playTone(220, 0.2, 'sine', 0.09, 0.05);
}

export function playFlip(): void {
  playTone(440, 0.08, 'sine', 0, 0.045);
}

export function playSparkle(): void {
  playTone(987.77, 0.11, 'sine', 0, 0.05);
  playTone(1318.5, 0.18, 'sine', 0.05, 0.045);
}

export function celebrate(origin?: { x: number; y: number }): void {
  playStarSound();
  triggerConfetti(origin);
}

export function celebrateVictory(): void {
  playVictoryFanfare();
  triggerConfetti({ x: 0.3, y: 0.45 });
  setTimeout(() => triggerConfetti({ x: 0.7, y: 0.45 }), 220);
}
