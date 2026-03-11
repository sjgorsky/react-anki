interface StatsProps {
  dueToday: number;
  learned: number;
  streak: number;
}

export function Stats({ dueToday, learned, streak }: StatsProps) {
  return (
    <div className="flex flex-wrap gap-6 text-sm">
      <div className="flex items-center gap-2">
        <span className="text-zinc-500 dark:text-zinc-400">Due today</span>
        <span className="font-semibold text-zinc-800 dark:text-zinc-100">{dueToday}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-zinc-500 dark:text-zinc-400">Learned</span>
        <span className="font-semibold text-zinc-800 dark:text-zinc-100">{learned}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-zinc-500 dark:text-zinc-400">Streak</span>
        <span className="font-semibold text-amber-600 dark:text-amber-400">{streak} days</span>
      </div>
    </div>
  );
}
