import { describe, expect, it } from 'vitest';
import { nextLevel, pickSpread } from '@kids/kit';
import { LEVELS, guessAt, judge, levelById, position } from './levels';

describe('levels', () => {
  it('keeps every target, label and tick inside its line', () => {
    for (const level of LEVELS) {
      const values = [...level.pool.map((t) => t.value), ...level.labels, ...level.ticks];
      for (const value of values) {
        expect(position(level, value)).toBeGreaterThanOrEqual(0);
        expect(position(level, value)).toBeLessThanOrEqual(1);
      }
      expect(level.pool.length).toBeGreaterThanOrEqual(8);
      expect([...level.pool].sort((a, b) => a.value - b.value)).toEqual(level.pool);
    }
  });

  it('snaps taps to pads on pad levels and judges them exactly', () => {
    const level = levelById(1);
    const seven = level.pool.find((t) => t.value === 7)!;
    expect(guessAt(level, 0.68)).toBe(7);
    expect(judge(level, seven, 7).outcome).toBe('catch');
    expect(judge(level, seven, 6).outcome).toBe('close');
    expect(judge(level, seven, 4).outcome).toBe('miss');
  });

  it('judges estimates by distance along the line', () => {
    const level = levelById(6); // 0 to 100, tolerance 10%
    const target = level.pool.find((t) => t.value === 40)!;
    expect(judge(level, target, 47)).toEqual({ error: 0.07, outcome: 'catch' });
    expect(judge(level, target, 25).outcome).toBe('close');
    expect(judge(level, target, 80).outcome).toBe('miss');
  });

  it('handles lines that start below zero', () => {
    const level = levelById(9);
    expect(position(level, 0)).toBe(0.5);
    expect(guessAt(level, 0.25)).toBe(-5);
    expect(level.pool.find((t) => t.value === -3)!.spoken).toBe('minus 3');
  });

  it('clamps taps outside the line and unknown level ids', () => {
    expect(guessAt(levelById(3), 1.4)).toBe(10);
    expect(guessAt(levelById(3), -0.2)).toBe(0);
    expect(levelById(99).id).toBe(10);
    expect(levelById(0).id).toBe(1);
  });
});

describe('kit', () => {
  it('moves level up at 80% success, down at 40%, and stays within bounds', () => {
    expect(nextLevel(3, 7, 8, 1, 10)).toBe(4);
    expect(nextLevel(3, 5, 8, 1, 10)).toBe(3);
    expect(nextLevel(3, 3, 8, 1, 10)).toBe(2);
    expect(nextLevel(10, 8, 8, 1, 10)).toBe(10);
    expect(nextLevel(1, 0, 8, 1, 10)).toBe(1);
    expect(nextLevel(5, 0, 0, 1, 10)).toBe(5);
  });

  it('spreads picks across the whole pool without repeats', () => {
    const pool = Array.from({ length: 99 }, (_, i) => i + 1);
    for (let run = 0; run < 50; run++) {
      const picks = pickSpread(pool, 8).sort((a, b) => a - b);
      expect(new Set(picks).size).toBe(8);
      expect(picks[0]).toBeLessThanOrEqual(12);
      expect(picks[7]).toBeGreaterThanOrEqual(87);
    }
    expect(pickSpread([1, 2, 3], 8).sort()).toEqual([1, 2, 3]);
  });
});
