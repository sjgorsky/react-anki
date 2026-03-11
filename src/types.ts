export type Rating = 1 | 2 | 3 | 4; // Again, Hard, Good, Easy

export interface Card {
  id: string;
  front: string;
  back: string;
  category: string;
  // SM-2 fields
  interval: number;       // days until next review
  easeFactor: number;
  repetitions: number;   // successful repetitions count
  dueDate: string;       // ISO date
}

export interface DeckState {
  cards: Card[];
  lastReviewDate: string | null; // ISO date for streak
}

export type View = 'study' | 'manage';

export const RATING_LABELS: Record<Rating, string> = {
  1: 'Again',
  2: 'Hard',
  3: 'Good',
  4: 'Easy',
};

export const CATEGORIES = [
  'Hooks',
  'State',
  'Props',
  'Components',
  'Lifecycle',
  'Context',
  'Refs',
  'Effects',
  'Rendering',
  'Events',
] as const;

export type Category = (typeof CATEGORIES)[number];
