import { useState } from 'react';
import type { Card } from '../types';
import { CATEGORIES } from '../types';
import { getInitialCardSM2 } from '../lib/sm2';

interface DeckManagerProps {
  cards: Card[];
  onUpdateCards: (updater: (cards: Card[]) => Card[]) => void;
  onResetToSeed: () => void;
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function DeckManager({ cards, onUpdateCards, onResetToSeed }: DeckManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [newCategory, setNewCategory] = useState('Hooks');
  const [filterCategory, setFilterCategory] = useState<string>('');

  const base = getInitialCardSM2();

  const addCard = () => {
    if (!newFront.trim() || !newBack.trim()) return;
    const card: Card = {
      id: generateId(),
      front: newFront.trim(),
      back: newBack.trim(),
      category: newCategory,
      ...base,
    };
    onUpdateCards((prev) => [...prev, card]);
    setNewFront('');
    setNewBack('');
  };

  const deleteCard = (id: string) => {
    onUpdateCards((prev) => prev.filter((c) => c.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const updateCard = (id: string, updates: Partial<Pick<Card, 'front' | 'back' | 'category'>>) => {
    onUpdateCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
    setEditingId(null);
  };

  const filtered = filterCategory
    ? cards.filter((c) => c.category === filterCategory)
    : cards;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-4">
        <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100">Manage deck</h2>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 px-3 py-1.5 text-sm"
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={onResetToSeed}
          className="text-sm text-amber-600 dark:text-amber-400 hover:underline"
        >
          Reset to default 20 cards
        </button>
      </div>

      <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 p-4">
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">Add card</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Question (front)"
            value={newFront}
            onChange={(e) => setNewFront(e.target.value)}
            className="rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 px-3 py-2 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400"
          />
          <textarea
            placeholder="Answer (back) — supports Markdown and code blocks"
            value={newBack}
            onChange={(e) => setNewBack(e.target.value)}
            rows={3}
            className="rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 px-3 py-2 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 resize-y"
          />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 px-3 py-1.5 text-sm"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={addCard}
            className="rounded-lg bg-zinc-800 dark:bg-zinc-600 text-white px-4 py-2 text-sm font-medium hover:bg-zinc-700 dark:hover:bg-zinc-500"
          >
            Add card
          </button>
        </div>
      </div>

      <ul className="space-y-2">
        {filtered.map((card) => (
          <li
            key={card.id}
            className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 p-4"
          >
            {editingId === card.id ? (
              <EditCardForm
                card={card}
                onSave={(updates) => updateCard(card.id, updates)}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {card.category}
                  </span>
                  <p className="font-medium text-zinc-800 dark:text-zinc-100">{card.front}</p>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{card.back}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingId(card.id)}
                    className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCard(card.id)}
                    className="text-sm text-red-600 dark:text-red-400 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function EditCardForm({
  card,
  onSave,
  onCancel,
}: {
  card: Card;
  onSave: (updates: Partial<Pick<Card, 'front' | 'back' | 'category'>>) => void;
  onCancel: () => void;
}) {
  const [front, setFront] = useState(card.front);
  const [back, setBack] = useState(card.back);
  const [category, setCategory] = useState(card.category);
  return (
    <div className="space-y-3">
      <input
        type="text"
        value={front}
        onChange={(e) => setFront(e.target.value)}
        className="w-full rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 px-3 py-2 text-zinc-800 dark:text-zinc-100"
      />
      <textarea
        value={back}
        onChange={(e) => setBack(e.target.value)}
        rows={4}
        className="w-full rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 px-3 py-2 text-zinc-800 dark:text-zinc-100 resize-y"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 px-3 py-1.5 text-sm"
      >
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onSave({ front, back, category })}
          className="rounded-lg bg-zinc-800 dark:bg-zinc-600 text-white px-3 py-1.5 text-sm"
        >
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-zinc-300 dark:border-zinc-600 px-3 py-1.5 text-sm text-zinc-700 dark:text-zinc-300"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
