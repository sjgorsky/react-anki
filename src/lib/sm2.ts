/**
 * SM-2 spaced repetition algorithm.
 * Quality: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy (correct = 3 or 4).
 */

const INITIAL_EASE = 2.5;
const MIN_EASE = 1.3;

/** EF' = EF + (0.1 - (5-q)*(0.08 + (5-q)*0.02)); clamp to MIN_EASE */
export function nextEaseFactor(currentEF: number, quality: number): number {
  const q = Math.max(1, Math.min(5, quality));
  const ef = currentEF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  return Math.max(MIN_EASE, Math.round(ef * 100) / 100);
}

/** I(1)=1, I(2)=6, I(n)=I(n-1)*EF (rounded up) */
export function nextInterval(repetitions: number, easeFactor: number): number {
  if (repetitions === 0) return 1;
  if (repetitions === 1) return 6;
  return Math.ceil(6 * Math.pow(easeFactor, repetitions - 1));
}

/** Quality 1–4; treat < 3 as failure (reset repetitions). */
export function isSuccessful(quality: number): boolean {
  return quality >= 3;
}

import type { Card } from '../types';

export function getInitialCardSM2(): Pick<Card, 'interval' | 'easeFactor' | 'repetitions' | 'dueDate'> {
  const now = new Date();
  return {
    interval: 0,
    easeFactor: INITIAL_EASE,
    repetitions: 0,
    dueDate: now.toISOString().slice(0, 10),
  };
}

export function scheduleCard(
  card: Pick<Card, 'interval' | 'easeFactor' | 'repetitions' | 'dueDate'>,
  quality: number
): { interval: number; easeFactor: number; repetitions: number; dueDate: string } {
  const success = isSuccessful(quality);
  let repetitions = card.repetitions;
  let easeFactor = card.easeFactor;
  let interval: number;

  if (!success) {
    repetitions = 0;
    interval = 1;
    // Still update EF on failure (per SM-2: only reset intervals)
    easeFactor = nextEaseFactor(card.easeFactor, quality);
  } else {
    repetitions += 1;
    easeFactor = nextEaseFactor(card.easeFactor, quality);
    interval = nextInterval(repetitions, easeFactor);
  }

  const due = new Date();
  due.setDate(due.getDate() + interval);
  return {
    interval,
    easeFactor,
    repetitions,
    dueDate: due.toISOString().slice(0, 10),
  };
}
