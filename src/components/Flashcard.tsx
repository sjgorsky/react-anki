import { useCallback, useEffect } from 'react';
import type { Card, Rating } from '../types';
import { RATING_LABELS } from '../types';
import { Markdown } from './Markdown';

interface FlashcardProps {
  card: Card;
  onRate: (rating: Rating) => void;
  isFlipped: boolean;
  onFlip: () => void;
}

export function Flashcard({ card, onRate, isFlipped, onFlip }: FlashcardProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        onFlip();
      }
      if (isFlipped) {
        const n = e.key === '1' ? 1 : e.key === '2' ? 2 : e.key === '3' ? 3 : e.key === '4' ? 4 : 0;
        if (n >= 1 && n <= 4) {
          e.preventDefault();
          onRate(n as Rating);
        }
      }
    },
    [isFlipped, onFlip, onRate]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="w-full max-w-xl mx-auto" style={{ perspective: '1000px' }}>
      <div
        className="relative w-full h-64 transition-transform duration-500 cursor-pointer"
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
        onClick={() => !isFlipped && onFlip()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            if (!isFlipped) onFlip();
          }
        }}
      >
        <div
          className="flip-card-front absolute inset-0 rounded-2xl bg-white dark:bg-zinc-800 shadow-xl border border-zinc-200 dark:border-zinc-700 flex flex-col items-center justify-center p-6"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-2">
            {card.category}
          </span>
          <div className="text-lg text-zinc-800 dark:text-zinc-100 text-center leading-relaxed">
            <Markdown>{card.front}</Markdown>
          </div>
          <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">Space or click to flip</p>
        </div>
        <div
          className="flip-card-back absolute inset-0 rounded-2xl bg-zinc-50 dark:bg-zinc-800 shadow-xl border border-zinc-200 dark:border-zinc-700 flex flex-col items-center justify-center p-6"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-2">
            Answer
          </span>
          <div className="text-lg text-zinc-800 dark:text-zinc-100 text-left leading-relaxed w-full">
            <Markdown>{card.back}</Markdown>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            {([1, 2, 3, 4] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRate(r);
                }}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-zinc-200 dark:bg-zinc-600 hover:bg-zinc-300 dark:hover:bg-zinc-500 text-zinc-800 dark:text-zinc-100"
              >
                {r}. {RATING_LABELS[r]}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">Or press 1–4</p>
        </div>
      </div>
    </div>
  );
}
