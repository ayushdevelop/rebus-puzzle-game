'use client';

import { PlayerStats } from '@/types';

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
