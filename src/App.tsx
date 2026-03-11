import { useState, useMemo } from 'react';
import { useDeckStorage } from './hooks/useStorage';
import { useTheme } from './hooks/useTheme';
import { scheduleCard } from './lib/sm2';
import type { Card, Rating, View } from './types';
import { Flashcard } from './components/Flashcard';
import { ProgressBar } from './components/ProgressBar';
import { Stats } from './components/Stats';
import { DeckManager } from './components/DeckManager';

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function getDueToday(cards: Card[]): Card[] {
  const today = todayStr();
  return cards.filter((c) => c.dueDate <= today);
}

function getLearnedCount(cards: Card[]): number {
  return cards.filter((c) => c.repetitions > 0).length;
}

function computeStreak(lastReviewDate: string | null): number {
  if (!lastReviewDate) return 0;
  const today = todayStr();
  if (lastReviewDate !== today) return 0;
  // Simplified: we only store last review date; full streak would need history.
  return 1;
}

export default function App() {
  const { deck, updateCards, setLastReviewDate, resetToSeed } = useDeckStorage();
  const [theme, toggleTheme] = useTheme();
  const [view, setView] = useState<View>('study');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const dueToday = useMemo(() => getDueToday(deck.cards), [deck.cards]);
  const learned = useMemo(() => getLearnedCount(deck.cards), [deck.cards]);
  const streak = useMemo(
    () => computeStreak(deck.lastReviewDate),
    [deck.lastReviewDate]
  );

  const handleRate = (rating: Rating) => {
    const card = dueToday[currentIndex];
    if (!card) return;
    const next = scheduleCard(card, rating);
    updateCards((cards) =>
      cards.map((c) => (c.id === card.id ? { ...c, ...next } : c))
    );
    setLastReviewDate(todayStr());
    setIsFlipped(false);
    setCurrentIndex((i) => Math.min(i + 1, dueToday.length));
  };

  const handleFlip = () => setIsFlipped((f) => !f);

  const sessionTotal = dueToday.length;
  const sessionDone = currentIndex;
  const currentCard = dueToday[currentIndex];

  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 transition-colors">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-800/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">
            React Anki
          </h1>
          <div className="flex items-center gap-4">
            <Stats dueToday={dueToday.length} learned={learned} streak={streak} />
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 px-3 py-1.5 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
            <button
              type="button"
              onClick={() => setView(view === 'study' ? 'manage' : 'study')}
              className="rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 px-3 py-1.5 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700"
            >
              {view === 'study' ? 'Manage deck' : 'Study'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {view === 'manage' ? (
          <DeckManager
            cards={deck.cards}
            onUpdateCards={updateCards}
            onResetToSeed={() => {
              resetToSeed();
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
          />
        ) : (
          <div className="space-y-8">
            <ProgressBar
              current={sessionDone}
              total={sessionTotal}
              label="Session progress"
            />
            {sessionTotal === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-8 text-center">
                <p className="text-zinc-600 dark:text-zinc-400">
                  No cards due today. Great job!
                </p>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-500">
                  Come back tomorrow or add more cards in Manage deck.
                </p>
              </div>
            ) : currentCard ? (
              <>
                <Flashcard
                  card={currentCard}
                  onRate={handleRate}
                  isFlipped={isFlipped}
                  onFlip={handleFlip}
                />
                <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
                  Space to flip · 1–4 to rate (when flipped)
                </p>
              </>
            ) : (
              <div className="rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-8 text-center">
                <p className="text-zinc-800 dark:text-zinc-100 font-medium">
                  Session complete
                </p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  You reviewed all {sessionTotal} cards due today.
                </p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
