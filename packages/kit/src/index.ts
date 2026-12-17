// Shared building blocks for every app in this workspace.
// Nothing here talks to the network: all state stays on the device (docs/master-plan.md section 3.1, rule 9).

/** Move difficulty after a round, aiming at roughly 80% success (rule 5). */
export function nextLevel(level: number, successes: number, trials: number, min: number, max: number): number {
  if (trials === 0) return level;
  const rate = successes / trials;
  if (rate >= 0.8) return Math.min(max, level + 1);
  if (rate <= 0.4) return Math.max(min, level - 1);
  return level;
}

export function shuffle<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** Pick n items spread across a sorted pool: one from each of n equal slices, in random order. */
export function pickSpread<T>(sortedPool: readonly T[], n: number, rng: () => number = Math.random): T[] {
  if (sortedPool.length <= n) return shuffle(sortedPool, rng);
  const picks: T[] = [];
  for (let i = 0; i < n; i++) {
    const start = Math.floor((i * sortedPool.length) / n);
    const end = Math.floor(((i + 1) * sortedPool.length) / n);
    picks.push(sortedPool[start + Math.floor(rng() * (end - start))]!);
  }
  return shuffle(picks, rng);
}

/** JSON state in localStorage. Falls back to memory when storage is unavailable. */
export function createStore<T>(key: string, defaults: T): { get(): T; set(value: T): void } {
  let value = defaults;
  try {
    const raw = localStorage.getItem(key);
    if (raw) value = { ...defaults, ...JSON.parse(raw) };
  } catch {
    // Private mode or corrupt data: start fresh.
  }
  return {
    get: () => value,
    set(next) {
      value = next;
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Keep playing from memory.
      }
    },
  };
}

/** Speak a prompt aloud so pre-readers can play (rule 7). Silent where speech is unsupported. */
export function say(text: string, enabled = true): void {
  if (!enabled || typeof speechSynthesis === 'undefined') return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.9;
  utterance.pitch = 1.1;
  speechSynthesis.speak(utterance);
}

let audio: AudioContext | undefined;

/** A short soft tone. Must first be called from a touch handler, as browsers require. */
export function tone(frequency: number, seconds = 0.15, delay = 0): void {
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') void audio.resume();
    const start = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.2, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
    osc.connect(gain).connect(audio.destination);
    osc.start(start);
    osc.stop(start + seconds + 0.02);
  } catch {
    // No audio available: the game is fully playable without it.
  }
}

export const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Parent gate: the action fires only after the button is held down (rule 10). */
export function holdToOpen(button: HTMLElement, onOpen: () => void, ms = 2000): void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const cancel = () => {
    clearTimeout(timer);
    button.classList.remove('holding');
  };
  button.style.setProperty('--hold-ms', `${ms}ms`);
  button.addEventListener('pointerdown', () => {
    button.classList.add('holding');
    timer = setTimeout(() => {
      cancel();
      onOpen();
    }, ms);
  });
  for (const type of ['pointerup', 'pointerleave', 'pointercancel']) button.addEventListener(type, cancel);
  button.addEventListener('contextmenu', (event) => event.preventDefault());
}
