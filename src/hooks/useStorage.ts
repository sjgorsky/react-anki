import { useState, useEffect, useCallback } from 'react';
import type { Card, DeckState } from '../types';
import { getSeedCards } from '../data/seedCards';

const STORAGE_KEY = 'react-anki-deck';

function loadDeck(): DeckState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DeckState;
      if (Array.isArray(parsed.cards) && parsed.cards.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  return { cards: getSeedCards(), lastReviewDate: null };
}

function saveDeck(state: DeckState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function useDeckStorage() {
  const [state, setState] = useState<DeckState>(loadDeck);

  useEffect(() => {
    saveDeck(state);
  }, [state]);

  const updateCards = useCallback((updater: (cards: Card[]) => Card[]) => {
    setState((prev) => ({ ...prev, cards: updater(prev.cards) }));
  }, []);

  const setLastReviewDate = useCallback((date: string | null) => {
    setState((prev) => ({ ...prev, lastReviewDate: date }));
  }, []);

  const resetToSeed = useCallback(() => {
    setState({ cards: getSeedCards(), lastReviewDate: null });
  }, []);

  return { deck: state, updateCards, setLastReviewDate, resetToSeed };
}
