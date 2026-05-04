'use client';

import { ClassicPuzzle, PlayerStats } from '@/types';

const STATS_KEY = 'rebus_player_stats';

const defaultStats = (): PlayerStats => ({
  streak: 0,
  lastSolvedDate: null,
  totalSolved: 0,
  totalAttempts: 0,
  history: [],
});

export function loadStats(): PlayerStats {
  if (typeof window === 'undefined') return defaultStats();
  try {
    const raw = localStorage.getItem(STATS_KEY);
    return raw ? (JSON.parse(raw) as PlayerStats) : defaultStats();
  } catch {
    return defaultStats();
  }
}

export function saveStats(stats: PlayerStats): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}

export function recordWin(
  puzzleId: string,
  timeMs: number,
  hintsUsed: number
): PlayerStats {
  const stats = loadStats();
  const today = new Date().toISOString().slice(0, 10);

  const solvedToday = stats.lastSolvedDate === today;
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const newStreak = solvedToday
    ? stats.streak
    : stats.lastSolvedDate === yesterday
    ? stats.streak + 1
    : 1;

  const updated: PlayerStats = {
    streak: newStreak,
    lastSolvedDate: today,
    totalSolved: stats.totalSolved + 1,
    totalAttempts: stats.totalAttempts + 1,
    history: [
      { puzzleId, date: today, timeMs, hintsUsed },
      ...stats.history.slice(0, 49),
    ],
  };
  saveStats(updated);
  return updated;
}

export function recordAttempt(): void {
  const stats = loadStats();
  saveStats({ ...stats, totalAttempts: stats.totalAttempts + 1 });
}

export function todayAlreadySolved(): boolean {
  const stats = loadStats();
  const today = new Date().toISOString().slice(0, 10);
  return stats.lastSolvedDate === today;
}

// ── Daily puzzle cache ────────────────────────────────────────────────────────

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function getCachedDailyPuzzle(): ClassicPuzzle | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(`rebus_daily_puzzle_${todayKey()}`);
    return raw ? (JSON.parse(raw) as ClassicPuzzle) : null;
  } catch { return null; }
}

export function cacheDailyPuzzle(puzzle: ClassicPuzzle): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(`rebus_daily_puzzle_${todayKey()}`, JSON.stringify(puzzle));
}

export function isDailyCompleted(): boolean {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem(`rebus_daily_done_${todayKey()}`);
}

export function markDailyCompleted(): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(`rebus_daily_done_${todayKey()}`, '1');
}

// ── Level solve counts ────────────────────────────────────────────────────────

export type LevelCounts = { easy: number; medium: number; hard: number };

export function getLevelCounts(): LevelCounts {
  if (typeof window === 'undefined') return { easy: 0, medium: 0, hard: 0 };
  try {
    const raw = localStorage.getItem('rebus_level_counts');
    return raw ? (JSON.parse(raw) as LevelCounts) : { easy: 0, medium: 0, hard: 0 };
  } catch { return { easy: 0, medium: 0, hard: 0 }; }
}

export function incrementLevelCount(difficulty: keyof LevelCounts): void {
  if (typeof window === 'undefined') return;
  const counts = getLevelCounts();
  counts[difficulty] = (counts[difficulty] ?? 0) + 1;
  localStorage.setItem('rebus_level_counts', JSON.stringify(counts));
}
