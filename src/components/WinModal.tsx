'use client';

import { useEffect, useState } from 'react';
import { Puzzle } from '@/types';
import { loadStats } from '@/lib/storage';

interface Props {
  puzzle: Puzzle;
  timeMs: number;
  hintsUsed: number;
  onNext: () => void;
  onClose: () => void;
  nextLabel?: string;
}

function fmt(ms: number) {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

const CONFETTI_COLORS = ['#f6a17a', '#bfa9e0', '#9ed1b3', '#f8d878', '#f0a8b8'];

function ConfettiPiece({ style }: { style: React.CSSProperties }) {
  return <div style={{ position: 'absolute', width: 8, height: 8, borderRadius: 2, ...style }} />;
}

export default function WinModal({ puzzle, timeMs, hintsUsed, onNext, onClose, nextLabel = 'Back to puzzles  →' }: Props) {
  const [stats, setStats] = useState({ streak: 0, totalSolved: 0 });
  const [confetti] = useState(() =>
    Array.from({ length: 24 }, (_, i) => ({
      id: i,
      left:  `${Math.random() * 90 + 5}%`,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      delay: `${Math.random() * 0.6}s`,
      duration: `${0.8 + Math.random() * 0.8}s`,
    }))
  );

  useEffect(() => {
    setStats(loadStats());
  }, []);

  return (
    <div
      className="fixed inset-0 flex items-end justify-center"
      style={{ background: 'rgba(42,37,32,0.5)', zIndex: 50, backdropFilter: 'blur(2px)' }}
      onClick={onClose}
    >
      {/* confetti */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {confetti.map((c) => (
          <ConfettiPiece
            key={c.id}
            style={{
              left: c.left,
              top: -12,
              background: c.color,
              animation: `confetti-fall ${c.duration} ${c.delay} ease-in forwards`,
            }}
          />
        ))}
      </div>

      <div
        className="w-full max-w-md rounded-t-3xl p-6 pb-10"
        style={{ background: 'var(--surface)', boxShadow: '0 -8px 40px -8px rgba(40,30,20,0.25)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* emoji burst */}
        <div className="text-center mb-4" style={{ fontSize: 48 }}>🎉</div>

        <h2 className="text-center" style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 900, fontSize: 24, color: 'var(--ink)', marginBottom: 4 }}>
          Solved!
        </h2>
        <p className="text-center" style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 13, color: 'var(--ink-soft)', marginBottom: 20 }}>
          The answer was{' '}
          <strong style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, color: 'var(--ink)' }}>
            {puzzle.answer}
          </strong>
        </p>

        {/* stat chips */}
        <div className="flex gap-3 justify-center mb-6">
          {[
            { label: 'Time',   value: fmt(timeMs) },
            { label: 'Hints',  value: String(hintsUsed) },
            { label: 'Streak', value: `${stats.streak} 🔥` },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="flex-1 flex flex-col items-center py-3 rounded-2xl"
              style={{ background: 'var(--bg)', border: '1.5px solid var(--border)' }}
            >
              <span style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 900, fontSize: 18, color: 'var(--ink)' }}>
                {value}
              </span>
              <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 10, color: 'var(--ink-soft)', marginTop: 2, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* cta */}
        <button
          onClick={onNext}
          className="w-full rounded-2xl py-4 transition-transform active:scale-95"
          style={{
            background: 'var(--primary)',
            color: '#fff',
            border: 'none',
            boxShadow: '0 4px 0 var(--primary-deep)',
            fontFamily: 'Nunito, system-ui, sans-serif',
            fontWeight: 800,
            fontSize: 15,
            cursor: 'pointer',
          }}
        >
          {nextLabel}
        </button>
      </div>
    </div>
  );
}
