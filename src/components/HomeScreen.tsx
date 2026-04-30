'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Puzzle } from '@/types';
import { loadStats } from '@/lib/storage';
import { PUZZLES } from '@/data/puzzles';

const DIFF_COLORS: Record<string, { bg: string; text: string }> = {
  easy:   { bg: '#d8ecdb', text: '#3f7556' },
  medium: { bg: '#fef3c7', text: '#8a7544' },
  hard:   { bg: '#fde2cf', text: '#9a5a3b' },
};

function PuzzleRow({ puzzle }: { puzzle: Puzzle }) {
  const dc = DIFF_COLORS[puzzle.difficulty];
  return (
    <Link href={`/game/${puzzle.id}`} className="block">
      <div
        className="flex items-center gap-3 p-3 rounded-2xl transition-opacity hover:opacity-80"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
      >
        <div
          className="flex items-center justify-center rounded-xl flex-none"
          style={{ width: 44, height: 44, background: 'var(--bg)', border: '1px solid var(--border)', fontSize: 22 }}
        >
          {puzzle.clues.find((c) => c.type === 'emoji')?.type === 'emoji'
            ? (puzzle.clues.find((c) => c.type === 'emoji') as { type: 'emoji'; emoji: string }).emoji
            : '🧩'}
        </div>
        <div className="flex-1 min-w-0">
          <div style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 14, color: 'var(--ink)' }}>
            {puzzle.answer.charAt(0) + puzzle.answer.slice(1).toLowerCase()}
          </div>
          <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: 'var(--ink-soft)', marginTop: 1 }}>
            {puzzle.answer.length} letters · {puzzle.category}
          </div>
        </div>
        <span
          className="px-2 py-0.5 rounded-full text-xs capitalize flex-none"
          style={{ background: dc.bg, color: dc.text, fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800 }}
        >
          {puzzle.difficulty}
        </span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--ink-soft)" strokeWidth="2" strokeLinecap="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </div>
    </Link>
  );
}

export default function HomeScreen({ daily }: { daily: Puzzle }) {
  const [stats, setStats] = useState<{ streak: number; totalSolved: number }>({ streak: 0, totalSolved: 0 });

  useEffect(() => {
    setStats(loadStats());
  }, []);

  const others = PUZZLES.filter((p) => p.id !== daily.id).slice(0, 6);

  return (
    <div className="flex flex-col flex-1 pb-8" style={{ background: 'var(--bg)' }}>
      {/* ── header ── */}
      <div className="flex items-center justify-between px-5 pt-6 pb-2">
        <div style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 900, fontSize: 22, color: 'var(--ink)' }}>
          Rebus
        </div>
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
        >
          <span style={{ fontSize: 14 }}>🔥</span>
          <span style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 13, color: 'var(--ink)' }}>
            {stats.streak}
          </span>
        </div>
      </div>

      <div className="px-5 pb-5">
        <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 13, color: 'var(--ink-soft)' }}>
          Decode the emojis. Type the word.
        </p>
      </div>

      {/* ── daily puzzle hero ── */}
      <div className="px-5 mb-5">
        <div
          className="rounded-3xl p-5"
          style={{ background: 'var(--surface)', border: '1.5px solid var(--border)', boxShadow: '0 8px 32px -16px rgba(40,30,20,0.18)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <span style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--primary-deep)' }}>
              Daily Puzzle
            </span>
            <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: 'var(--ink-soft)' }}>
              {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          </div>

          {/* clue preview */}
          <div className="flex items-center gap-2 mb-5 flex-wrap">
            {daily.clues.map((clue, i) => {
              if (clue.type === 'operator') {
                return <span key={i} style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 900, fontSize: 20, color: 'var(--ink-soft)' }}>{clue.symbol}</span>;
              }
              if (clue.type === 'emoji') {
                return (
                  <div key={i} className="rounded-xl flex items-center justify-center"
                    style={{ width: 56, height: 56, background: 'var(--bg)', border: '1.5px solid var(--border)', fontSize: 28 }}>
                    {clue.emoji}
                  </div>
                );
              }
              return <span key={i} style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 16 }}>{clue.value}</span>;
            })}
          </div>

          <div style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 16, color: 'var(--ink)', marginBottom: 4 }}>
            {daily.answer.length}-letter {daily.difficulty} puzzle
          </div>
          <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 12, color: 'var(--ink-soft)', marginBottom: 14 }}>
            Category: {daily.category}
          </div>

          <Link href={`/game/${daily.id}`}>
            <button
              className="w-full rounded-2xl py-3.5 transition-transform active:scale-95"
              style={{
                background: 'var(--primary)',
                color: '#fff',
                border: 'none',
                boxShadow: '0 4px 0 var(--primary-deep)',
                fontFamily: 'Nunito, system-ui, sans-serif',
                fontWeight: 800,
                fontSize: 14,
                cursor: 'pointer',
              }}
            >
              Start puzzle  →
            </button>
          </Link>
        </div>
      </div>

      {/* ── AI puzzle card ── */}
      <div className="px-5 mb-5">
        <Link href="/ai">
          <div
            className="rounded-3xl p-5 flex items-center gap-4 transition-opacity hover:opacity-90"
            style={{ background: 'var(--ink)', border: '1.5px solid var(--ink)', boxShadow: '0 8px 24px -12px rgba(40,30,20,0.30)' }}
          >
            <div className="rounded-2xl flex items-center justify-center flex-none"
              style={{ width: 52, height: 52, background: 'rgba(255,255,255,0.1)', fontSize: 26 }}>
              ✦
            </div>
            <div className="flex-1 min-w-0">
              <div style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 900, fontSize: 15, color: '#fff', marginBottom: 3 }}>
                AI-Generated Puzzle
              </div>
              <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.55)' }}>
                Classic spatial rebus — new every time
              </div>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </div>
        </Link>
      </div>

      {/* ── puzzle list ── */}
      <div className="px-5">
        <h2 style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 15, color: 'var(--ink)', marginBottom: 12 }}>
          More puzzles
        </h2>
        <div className="flex flex-col gap-2.5">
          {others.map((p) => <PuzzleRow key={p.id} puzzle={p} />)}
        </div>
      </div>

      {/* ── stats strip ── */}
      <div className="px-5 mt-6">
        <div className="flex gap-2.5">
          {[
            { label: 'Solved', value: stats.totalSolved },
            { label: 'Streak', value: `${stats.streak} 🔥` },
          ].map(({ label, value }) => (
            <div key={label} className="flex-1 rounded-2xl py-4 flex flex-col items-center"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <span style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 900, fontSize: 20, color: 'var(--ink)' }}>{value}</span>
              <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 10, color: 'var(--ink-soft)', marginTop: 2, textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
