// The learning content of Lily Line: ten ponds, from finding a numeral on a labelled 0-10 line
// to estimating fractions. Pure data and functions, so it is unit-tested without a browser.

export interface Target {
  value: number;
  label: string;
  spoken: string;
}

export interface Level {
  id: number;
  min: number;
  max: number;
  /** A lily pad at every whole number; taps snap to a pad and must be exact. */
  pads: boolean;
  /** Values printed on the line. */
  labels: number[];
  /** Unlabelled marks. */
  ticks: number[];
  /** How close counts as a catch, as a fraction of the line's length. Ignored when pads is true. */
  tolerance: number;
  /** All possible targets, sorted by value. */
  pool: Target[];
  /** A question for the grown-up to ask after the round. */
  talk: string;
}

export type Outcome = 'catch' | 'close' | 'miss';

const whole = (value: number): Target => ({
  value,
  label: String(value),
  spoken: value < 0 ? `minus ${-value}` : String(value),
});

const range = (from: number, to: number, step = 1): number[] => {
  const out: number[] = [];
  for (let v = from; v <= to; v += step) out.push(v);
  return out;
};

const fraction = (n: number, d: number, spoken: string): Target => ({ value: n / d, label: `${n}/${d}`, spoken });

const fractions: Target[] = [
  fraction(1, 10, 'one tenth'),
  fraction(1, 8, 'one eighth'),
  fraction(1, 5, 'one fifth'),
  fraction(1, 4, 'one quarter'),
  fraction(1, 3, 'one third'),
  fraction(3, 8, 'three eighths'),
  fraction(2, 5, 'two fifths'),
  fraction(1, 2, 'one half'),
  fraction(3, 5, 'three fifths'),
  fraction(5, 8, 'five eighths'),
  fraction(2, 3, 'two thirds'),
  fraction(3, 4, 'three quarters'),
  fraction(4, 5, 'four fifths'),
  fraction(7, 8, 'seven eighths'),
  fraction(9, 10, 'nine tenths'),
];

export const LEVELS: Level[] = [
  { id: 1, min: 0, max: 10, pads: true, labels: range(0, 10), ticks: [], tolerance: 0, pool: range(1, 10).map(whole),
    talk: 'Count the lily pads together out loud. Which number comes after 6?' },
  { id: 2, min: 0, max: 10, pads: true, labels: [0, 5, 10], ticks: [], tolerance: 0, pool: range(1, 9).map(whole),
    talk: 'How did you find 7 when the pad had no number on it?' },
  { id: 3, min: 0, max: 10, pads: false, labels: [0, 10], ticks: [], tolerance: 0.1, pool: range(1, 9).map(whole),
    talk: 'Where is 5 on the line? Why is it in the middle?' },
  { id: 4, min: 0, max: 20, pads: false, labels: [0, 10, 20], ticks: [], tolerance: 0.1, pool: range(1, 19).map(whole),
    talk: 'Is 12 closer to 10 or to 20? How do you know?' },
  { id: 5, min: 0, max: 100, pads: false, labels: [0, 50, 100], ticks: range(10, 90, 10), tolerance: 0.08, pool: range(1, 99).map(whole),
    talk: 'Each little mark is 10. Count in tens together up to 100.' },
  { id: 6, min: 0, max: 100, pads: false, labels: [0, 100], ticks: [], tolerance: 0.1, pool: range(1, 99).map(whole),
    talk: 'Where would 50 go? And 25? How did you work it out?' },
  { id: 7, min: 0, max: 1000, pads: false, labels: [0, 500, 1000], ticks: range(100, 900, 100), tolerance: 0.08, pool: range(1, 999).map(whole),
    talk: 'Is 480 nearer to 0, 500 or 1000? What about 730?' },
  { id: 8, min: 0, max: 1000, pads: false, labels: [0, 1000], ticks: [], tolerance: 0.1, pool: range(1, 999).map(whole),
    talk: '100 looks very close to 0 on this line. Why is that?' },
  { id: 9, min: -10, max: 10, pads: false, labels: [-10, 0, 10], ticks: [], tolerance: 0.08, pool: [...range(-9, -1), ...range(1, 9)].map(whole),
    talk: 'Where have you seen numbers below zero? (A thermometer, a lift, a debt.)' },
  { id: 10, min: 0, max: 1, pads: false, labels: [0, 1], ticks: [], tolerance: 0.08, pool: fractions,
    talk: 'Which is bigger, one half or one third? Share a pretend pizza to check.' },
];

export const MAX_LEVEL = LEVELS.length;

export const levelById = (id: number): Level => LEVELS[Math.min(MAX_LEVEL, Math.max(1, id)) - 1]!;

/** Where a value sits along the line, from 0 (left end) to 1 (right end). */
export const position = (level: Level, value: number): number => (value - level.min) / (level.max - level.min);

/** Turn a tap position (0 to 1) into a guessed value. On pad levels it snaps to the nearest pad. */
export function guessAt(level: Level, p: number): number {
  const clamped = Math.min(1, Math.max(0, p));
  const value = level.min + clamped * (level.max - level.min);
  return level.pads ? Math.round(value) : value;
}

/** Error is the distance from the target as a fraction of the line (the "percent absolute error" used in the research). */
export function judge(level: Level, target: Target, guess: number): { error: number; outcome: Outcome } {
  const error = Math.abs(guess - target.value) / (level.max - level.min);
  if (level.pads) {
    const padsOff = Math.round(Math.abs(guess - target.value));
    return { error, outcome: padsOff === 0 ? 'catch' : padsOff === 1 ? 'close' : 'miss' };
  }
  return { error, outcome: error <= level.tolerance ? 'catch' : error <= level.tolerance * 2 ? 'close' : 'miss' };
}
