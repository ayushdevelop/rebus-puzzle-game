'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Puzzle } from '@/types';
import { recordWin, recordAttempt } from '@/lib/storage';
import LetterSlots from './LetterSlots';
import WinModal from './WinModal';

type Status = 'playing' | 'paused' | 'won';

const MAX_HINTS = 3;
const DIFF_COLORS: Record<string, { bg: string; text: string }> = {
  easy:   { bg: '#d8ecdb', text: '#3f7556' },
  medium: { bg: '#fef3c7', text: '#8a7544' },
  hard:   { bg: '#fde2cf', text: '#9a5a3b' },
};

function fmt(ms: number) {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export default function GameScreen({ puzzle }: { puzzle: Puzzle }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [status, setStatus] = useState<Status>('playing');
  const [typed, setTyped]   = useState('');
  const [revealedIndices, setRevealedIndices] = useState<number[]>([]);
  const [pastGuesses, setPastGuesses]         = useState<string[]>([]);
  const [hintsUsed, setHintsUsed]             = useState(0);
  const [elapsedMs, setElapsedMs]             = useState(0);
  const [shaking, setShaking]                 = useState(false);
  const [showWin, setShowWin]                 = useState(false);
  const [winStats, setWinStats]               = useState<{ timeMs: number; hintsUsed: number } | null>(null);

  const answer = puzzle.answer; // always uppercase

  // ── timer ────────────────────────────────────────────────────────────────
  const lastTickRef = useRef(Date.now());
  useEffect(() => {
    if (status !== 'playing') return;
    lastTickRef.current = Date.now();
    const id = setInterval(() => {
      const now = Date.now();
      setElapsedMs((e) => e + (now - lastTickRef.current));
      lastTickRef.current = now;
    }, 250);
    return () => clearInterval(id);
  }, [status]);

  // ── keep keyboard open ───────────────────────────────────────────────────
  useEffect(() => {
    if (status === 'playing') inputRef.current?.focus();
  }, [status]);

  // ── derived display ──────────────────────────────────────────────────────
  // Each slot: char to show, whether it was locked by a hint
  const lockedCount = revealedIndices.length;
  const maxTyped    = answer.length - lockedCount;

  const displayLetters = answer.split('').map((correct, i) => {
    if (revealedIndices.includes(i)) return { char: correct, locked: true };
    // map typed chars sequentially into unlocked slots
    let t = 0;
    for (let j = 0; j < i; j++) if (!revealedIndices.includes(j)) t++;
    return { char: typed[t] ?? '', locked: false };
  });

  // full guess merges typed + revealed
  const buildFullGuess = useCallback((currentTyped: string) =>
    answer.split('').map((correct, i) => {
      if (revealedIndices.includes(i)) return correct;
      let t = 0;
      for (let j = 0; j < i; j++) if (!revealedIndices.includes(j)) t++;
      return currentTyped[t] ?? '';
    }).join(''),
    [answer, revealedIndices]
  );

  // ── submit ───────────────────────────────────────────────────────────────
  const handleSubmit = useCallback(() => {
    if (status !== 'playing') return;
    const guess = buildFullGuess(typed);
    if (guess.toUpperCase() === answer) {
      setStatus('won');
      const totalHints = hintsUsed + revealedIndices.length;
      recordWin(puzzle.id, elapsedMs, totalHints);
      setWinStats({ timeMs: elapsedMs, hintsUsed: totalHints });
      setTimeout(() => setShowWin(true), 400);
    } else {
      recordAttempt();
      setPastGuesses((p) => [typed, ...p]);
      setTyped('');
      setShaking(true);
      setTimeout(() => setShaking(false), 550);
    }
  }, [status, typed, buildFullGuess, answer, hintsUsed, revealedIndices, puzzle.id, elapsedMs]);

  // ── hint ─────────────────────────────────────────────────────────────────
  const handleHint = useCallback(() => {
    if (revealedIndices.length >= MAX_HINTS || status !== 'playing') return;
    const candidates = answer.split('').map((_, i) => i).filter((i) => {
      if (revealedIndices.includes(i)) return false;
      let t = 0;
      for (let j = 0; j < i; j++) if (!revealedIndices.includes(j)) t++;
      return !typed[t];
    });
    if (!candidates.length) return;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    setRevealedIndices((prev) => [...prev, pick]);
    setHintsUsed((h) => h + 1);
  }, [answer, revealedIndices, status, typed]);

  // ── input handler ────────────────────────────────────────────────────────
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (status !== 'playing') return;
    const val = e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, maxTyped);
    setTyped(val);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSubmit();
  };

  // ── pause ─────────────────────────────────────────────────────────────────
  const togglePause = () =>
    setStatus((s) => (s === 'playing' ? 'paused' : 'playing'));

  const dc = DIFF_COLORS[puzzle.difficulty];
  const hintsLeft = MAX_HINTS - revealedIndices.length;

  return (
    <div className="flex flex-col h-screen select-none" style={{ background: 'var(--bg)' }}>

      {/* ── top bar ── */}
      <div className="flex items-center justify-between px-5 pt-5 pb-2">
        <button
          onClick={() => router.push('/')}
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: 'var(--surface)', border: '1.5px solid var(--border)' }}
          aria-label="Back"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div className="text-center">
          <div style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 14 }}>Rebus</div>
          <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: 'var(--ink-soft)' }}>
            {status === 'paused' ? 'Paused' : fmt(elapsedMs)}
          </div>
        </div>

        <button
          onClick={togglePause}
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: 'var(--surface)', border: '1.5px solid var(--border)' }}
          aria-label={status === 'paused' ? 'Resume' : 'Pause'}
        >
          {status === 'paused'
            ? <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            : <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
          }
        </button>
      </div>

      {/* difficulty badge */}
      <div className="px-5 pb-3 flex items-center gap-2">
        <span
          className="px-3 py-1 rounded-full text-xs capitalize"
          style={{ background: dc.bg, color: dc.text, fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800 }}
        >
          {puzzle.difficulty}
        </span>
        <span style={{ fontSize: 11, color: 'var(--ink-soft)', fontFamily: 'Inter, system-ui, sans-serif' }}>
          {puzzle.category}
        </span>
      </div>

      {/* ── rebus clue card ── */}
      <div
        className="mx-5 rounded-3xl p-6 flex flex-col items-center"
        style={{
          background: 'var(--surface)',
          border: '1.5px solid var(--border)',
          boxShadow: '0 8px 32px -16px rgba(40,30,20,0.18)',
          minHeight: 170,
          justifyContent: 'center',
        }}
      >
        <p style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 700, fontSize: 11, color: 'var(--ink-soft)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 18 }}>
          What phrase does this say?
        </p>

        {status === 'paused' ? (
          <span style={{ fontSize: 36 }}>⏸</span>
        ) : (
          <div className="flex items-center gap-3 flex-wrap justify-center">
            {puzzle.clues.map((clue, i) => {
              if (clue.type === 'operator') {
                return (
                  <span key={i} style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 900, fontSize: 22, color: 'var(--ink-soft)' }}>
                    {clue.symbol}
                  </span>
                );
              }
              if (clue.type === 'emoji') {
                return (
                  <div key={i} className="flex flex-col items-center gap-1.5">
                    <div
                      className="rounded-2xl flex items-center justify-center"
                      style={{ width: 76, height: 76, background: 'var(--bg)', border: '1.5px solid var(--border)', fontSize: 38, lineHeight: 1 }}
                    >
                      {clue.emoji}
                    </div>
                  </div>
                );
              }
              return (
                <span key={i} style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 18, color: 'var(--ink)' }}>
                  {clue.value}
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* ── answer slots ── */}
      <div className="px-5 pt-6">
        <p style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 700, fontSize: 11, color: 'var(--ink-soft)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12, textAlign: 'center' }}>
          Your answer
        </p>
        <LetterSlots
          letters={displayLetters}
          shaking={shaking}
          onClick={() => inputRef.current?.focus()}
        />
        <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: 'var(--ink-soft)', marginTop: 10, textAlign: 'center' }}>
          {answer.length} letters · type your guess
        </p>
      </div>

      {/* wrong guesses */}
      {pastGuesses.length > 0 && (
        <div className="px-5 pt-3 flex flex-wrap gap-1.5 justify-center fade-up">
          {pastGuesses.slice(0, 5).map((g, i) => (
            <span key={i} className="px-2.5 py-0.5 rounded-full text-xs line-through"
              style={{ background: '#fde8e8', color: '#b04040', fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 700 }}>
              {g}
            </span>
          ))}
        </div>
      )}

      <div className="flex-1" />

      {/* ── action row ── */}
      <div className="px-5 pb-safe pb-8 pt-4 flex gap-3">
        <button
          onClick={handleHint}
          disabled={hintsLeft === 0 || status !== 'playing'}
          className="flex-1 flex items-center justify-center gap-2 rounded-2xl py-3.5 transition-opacity disabled:opacity-40"
          style={{
            background: 'var(--surface)',
            border: '1.5px solid var(--border)',
            fontFamily: 'Nunito, system-ui, sans-serif',
            fontWeight: 700,
            fontSize: 13,
            color: 'var(--ink)',
            cursor: hintsLeft === 0 ? 'not-allowed' : 'pointer',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18h6M10 22h4M12 2a7 7 0 0 1 4 12.73V17a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-2.27A7 7 0 0 1 12 2z" />
          </svg>
          Reveal letter
          <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 10, color: 'var(--ink-soft)' }}>
            {hintsLeft}/{MAX_HINTS}
          </span>
        </button>

        <button
          onClick={handleSubmit}
          disabled={status !== 'playing'}
          className="rounded-2xl px-7 py-3.5 disabled:opacity-40 active:scale-95 transition-transform"
          style={{
            background: 'var(--primary)',
            color: '#fff',
            border: 'none',
            boxShadow: '0 4px 0 var(--primary-deep)',
            fontFamily: 'Nunito, system-ui, sans-serif',
            fontWeight: 800,
            fontSize: 14,
            cursor: status !== 'playing' ? 'not-allowed' : 'pointer',
          }}
        >
          Submit
        </button>
      </div>

      {/* invisible keyboard hook — controlled input drives `typed` state */}
      <input
        ref={inputRef}
        type="text"
        value={typed}
        maxLength={maxTyped}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="characters"
        spellCheck={false}
        aria-label="Type your answer"
        style={{ position: 'fixed', opacity: 0, top: 0, left: 0, width: 1, height: 1, pointerEvents: 'none' }}
      />

      {showWin && winStats && (
        <WinModal
          puzzle={puzzle}
          timeMs={winStats.timeMs}
          hintsUsed={winStats.hintsUsed}
          onNext={() => router.push('/')}
          onClose={() => setShowWin(false)}
        />
      )}
    </div>
  );
}
