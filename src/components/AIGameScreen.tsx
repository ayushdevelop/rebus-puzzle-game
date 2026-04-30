'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ClassicPuzzle } from '@/types';
import { recordWin, recordAttempt } from '@/lib/storage';
import LetterSlots from './LetterSlots';
import WinModal from './WinModal';
import ClassicRebusDisplay from './ClassicRebusDisplay';

type Status = 'loading' | 'playing' | 'paused' | 'won' | 'revealed' | 'error';

const DIFF_COLORS: Record<string, { bg: string; text: string }> = {
  easy:   { bg: '#d8ecdb', text: '#3f7556' },
  medium: { bg: '#fef3c7', text: '#8a7544' },
  hard:   { bg: '#fde2cf', text: '#9a5a3b' },
};

function fmt(ms: number) {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export default function AIGameScreen() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [puzzle, setPuzzle]           = useState<ClassicPuzzle | null>(null);
  const [status, setStatus]           = useState<Status>('loading');
  const [typed, setTyped]             = useState('');
  const [pastGuesses, setPastGuesses] = useState<string[]>([]);
  const [elapsedMs, setElapsedMs]     = useState(0);
  const [shaking, setShaking]         = useState(false);
  const [showWin, setShowWin]         = useState(false);
  const [winStats, setWinStats]       = useState<{ timeMs: number } | null>(null);
  const [showHint, setShowHint]       = useState(false);
  const [difficulty, setDifficulty]   = useState<'easy' | 'medium' | 'hard'>('medium');
  const [usedAnswers, setUsedAnswers] = useState<string[]>([]);

  // ── fetch ─────────────────────────────────────────────────────────────────
  const fetchPuzzle = useCallback(async (diff: string, exclude: string[]) => {
    setStatus('loading');
    setTyped('');
    setPastGuesses([]);
    setElapsedMs(0);
    setShaking(false);
    setShowWin(false);
    setWinStats(null);
    setShowHint(false);

    try {
      const res = await fetch('/api/puzzle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ difficulty: diff, exclude }),
      });
      if (!res.ok) throw new Error('API error');
      const data: ClassicPuzzle = await res.json();
      setPuzzle(data);
      setStatus('playing');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => { fetchPuzzle(difficulty, []); }, []); // eslint-disable-line

  // ── timer ─────────────────────────────────────────────────────────────────
  const lastTickRef = useRef(Date.now());
  useEffect(() => {
    if (status !== 'playing') return;
    lastTickRef.current = Date.now();
    const id = setInterval(() => {
      const now = Date.now();
      setElapsedMs(e => e + (now - lastTickRef.current));
      lastTickRef.current = now;
    }, 250);
    return () => clearInterval(id);
  }, [status]);

  useEffect(() => {
    if (status === 'playing') inputRef.current?.focus();
  }, [status]);

  if (!puzzle || status === 'loading') return <LoadingScreen />;
  if (status === 'error') return (
    <ErrorScreen onRetry={() => fetchPuzzle(difficulty, usedAnswers)} />
  );

  const answer    = puzzle.answer.replace(/\s/g, '');
  const maxTyped  = answer.length;

  const displayLetters = answer.split('').map((_, i) => ({
    char: typed[i] ?? '',
    locked: false,
  }));

  // ── submit ────────────────────────────────────────────────────────────────
  const handleSubmit = () => {
    if (status !== 'playing' || !typed) return;
    if (typed.toUpperCase() === answer.toUpperCase()) {
      setStatus('won');
      recordWin(puzzle.id, elapsedMs, showHint ? 1 : 0);
      setUsedAnswers(p => [...p, puzzle.answer]);
      setWinStats({ timeMs: elapsedMs });
      setTimeout(() => setShowWin(true), 400);
    } else {
      recordAttempt();
      setPastGuesses(p => [typed, ...p]);
      setTyped('');
      setShaking(true);
      setTimeout(() => setShaking(false), 550);
    }
  };

  // ── show answer ───────────────────────────────────────────────────────────
  const handleShowAnswer = () => {
    if (pastGuesses.length === 0) return;
    setStatus('revealed');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (status !== 'playing') return;
    setTyped(e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, maxTyped));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit();
  };

  const nextPuzzle = (diff: 'easy' | 'medium' | 'hard') => {
    setDifficulty(diff);
    fetchPuzzle(diff, usedAnswers);
  };

  const dc             = DIFF_COLORS[puzzle.difficulty] ?? DIFF_COLORS.medium;
  const canShowAnswer  = pastGuesses.length >= 1;
  const isRevealed     = status === 'revealed';
  const isActive       = status === 'playing' || status === 'paused';

  return (
    <div className="flex flex-col h-screen select-none" style={{ background: 'var(--bg)' }}>

      {/* ── header ── */}
      <div className="flex items-center justify-between px-5 pt-5 pb-2">
        <div style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 900, fontSize: 20, color: 'var(--ink)' }}>
          Rebus
        </div>

        <div className="text-center">
          <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: 'var(--ink-soft)' }}>
            {status === 'paused' ? 'Paused' : isRevealed ? 'Revealed' : fmt(elapsedMs)}
          </div>
        </div>

        <button
          onClick={() => setStatus(s => s === 'playing' ? 'paused' : 'playing')}
          disabled={!isActive}
          className="w-9 h-9 rounded-xl flex items-center justify-center disabled:opacity-30"
          style={{ background: 'var(--surface)', border: '1.5px solid var(--border)' }}
          aria-label={status === 'paused' ? 'Resume' : 'Pause'}
        >
          {status === 'paused'
            ? <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            : <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
          }
        </button>
      </div>

      {/* difficulty + category */}
      <div className="px-5 pb-3 flex items-center gap-2">
        <span className="px-3 py-1 rounded-full text-xs capitalize"
          style={{ background: dc.bg, color: dc.text, fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800 }}>
          {puzzle.difficulty}
        </span>
        <span style={{ fontSize: 11, color: 'var(--ink-soft)', fontFamily: 'Inter, system-ui, sans-serif' }}>
          {puzzle.category}
        </span>
      </div>

      {/* ── puzzle card ── */}
      <div className="mx-5 rounded-3xl p-6 flex flex-col items-center"
        style={{
          background: 'var(--surface)', border: '1.5px solid var(--border)',
          boxShadow: '0 8px 32px -16px rgba(40,30,20,0.18)', minHeight: 170, justifyContent: 'center',
        }}
      >
        <p style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 700, fontSize: 11, color: 'var(--ink-soft)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 20 }}>
          What phrase does this say?
        </p>

        {status === 'paused'
          ? <span style={{ fontSize: 36 }}>⏸</span>
          : <ClassicRebusDisplay visual={puzzle.visual} />
        }

        {/* hint text */}
        {showHint && (
          <div className="mt-4 px-4 py-2 rounded-2xl fade-up"
            style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}>
            <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 12, color: 'var(--ink-soft)', textAlign: 'center', lineHeight: 1.5 }}>
              💡 {puzzle.hint}
            </p>
          </div>
        )}
      </div>

      {/* ── revealed answer ── */}
      {isRevealed && (
        <div className="mx-5 mt-3 rounded-2xl p-4 fade-up"
          style={{ background: '#fde2cf', border: '1.5px solid var(--primary-deep)' }}>
          <p style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 900, fontSize: 20, color: 'var(--ink)', textAlign: 'center', marginBottom: 4 }}>
            {puzzle.answer}
          </p>
          <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: '#9a5a3b', textAlign: 'center', lineHeight: 1.5 }}>
            {puzzle.explanation}
          </p>
        </div>
      )}

      {/* ── letter slots ── */}
      {!isRevealed && (
        <div className="px-5 pt-5">
          <p style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 700, fontSize: 11, color: 'var(--ink-soft)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12, textAlign: 'center' }}>
            Your answer
          </p>
          <LetterSlots
            letters={displayLetters}
            shaking={shaking}
            onClick={() => inputRef.current?.focus()}
          />
          <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: 'var(--ink-soft)', marginTop: 10, textAlign: 'center' }}>
            {puzzle.answer.length} letters · type your guess
          </p>
        </div>
      )}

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

      {/* ── action area ── */}
      {isRevealed ? (
        /* post-reveal: difficulty picker + next */
        <div className="px-5 pb-8 pt-4 flex flex-col gap-3">
          <div className="flex gap-2 justify-center">
            {(['easy', 'medium', 'hard'] as const).map(d => (
              <button key={d} onClick={() => nextPuzzle(d)}
                className="flex-1 rounded-2xl py-2.5 capitalize transition-all active:scale-95"
                style={{
                  background: d === difficulty ? 'var(--ink)' : 'var(--surface)',
                  color: d === difficulty ? '#fff' : 'var(--ink)',
                  border: `1.5px solid ${d === difficulty ? 'var(--ink)' : 'var(--border)'}`,
                  fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 13, cursor: 'pointer',
                }}>
                {d}
              </button>
            ))}
          </div>
          <button onClick={() => nextPuzzle(difficulty)}
            className="w-full rounded-2xl py-3.5 transition-transform active:scale-95"
            style={{ background: 'var(--primary)', color: '#fff', border: 'none', boxShadow: '0 4px 0 var(--primary-deep)', fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>
            Next puzzle →
          </button>
        </div>
      ) : (
        <div className="px-5 pb-8 pt-4 flex flex-col gap-2.5">
          {/* main row: hint + submit */}
          <div className="flex gap-3">
            <button
              onClick={() => setShowHint(true)}
              disabled={showHint || status !== 'playing'}
              className="flex-1 flex items-center justify-center gap-2 rounded-2xl py-3.5 transition-opacity disabled:opacity-40"
              style={{
                background: 'var(--surface)', border: '1.5px solid var(--border)',
                fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 700, fontSize: 13, color: 'var(--ink)',
                cursor: showHint ? 'default' : 'pointer',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18h6M10 22h4M12 2a7 7 0 0 1 4 12.73V17a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-2.27A7 7 0 0 1 12 2z" />
              </svg>
              {showHint ? 'Hint shown' : 'Hint'}
            </button>

            <button
              onClick={handleSubmit}
              disabled={status !== 'playing' || !typed}
              className="rounded-2xl px-7 py-3.5 disabled:opacity-40 active:scale-95 transition-transform"
              style={{
                background: 'var(--primary)', color: '#fff', border: 'none',
                boxShadow: '0 4px 0 var(--primary-deep)',
                fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 14,
                cursor: status !== 'playing' || !typed ? 'not-allowed' : 'pointer',
              }}
            >
              Submit
            </button>
          </div>

          {/* show answer row */}
          <button
            onClick={handleShowAnswer}
            disabled={!canShowAnswer || status !== 'playing'}
            className="w-full rounded-2xl py-2.5 transition-opacity disabled:opacity-30"
            style={{
              background: 'transparent',
              border: `1.5px solid ${canShowAnswer ? '#e88858' : 'var(--border)'}`,
              color: canShowAnswer ? '#e88858' : 'var(--ink-soft)',
              fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 700, fontSize: 13,
              cursor: canShowAnswer && status === 'playing' ? 'pointer' : 'not-allowed',
            }}
          >
            {canShowAnswer ? 'Show answer' : 'Show answer (guess first)'}
          </button>
        </div>
      )}

      {/* invisible keyboard input */}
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
          puzzle={{ id: puzzle.id, answer: puzzle.answer, difficulty: puzzle.difficulty, category: puzzle.category, clues: [], hint: puzzle.hint }}
          timeMs={winStats.timeMs}
          hintsUsed={showHint ? 1 : 0}
          onNext={() => nextPuzzle(difficulty)}
          onClose={() => setShowWin(false)}
          nextLabel="Next puzzle →"
        />
      )}
    </div>
  );
}

// ── sub-screens ───────────────────────────────────────────────────────────

function LoadingScreen() {
  return (
    <div className="flex flex-col h-screen items-center justify-center gap-5" style={{ background: 'var(--bg)' }}>
      <div style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 900, fontSize: 22, color: 'var(--ink)' }}>
        Rebus
      </div>
      <div style={{
        width: 44, height: 44, borderRadius: '50%',
        border: '4px solid var(--border)', borderTopColor: 'var(--primary)',
        animation: 'spin 0.9s linear infinite',
      }} />
      <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 13, color: 'var(--ink-soft)' }}>
        Generating puzzle…
      </p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function ErrorScreen({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col h-screen items-center justify-center gap-5 px-8" style={{ background: 'var(--bg)' }}>
      <span style={{ fontSize: 40 }}>😬</span>
      <p style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 17, color: 'var(--ink)', textAlign: 'center' }}>
        Couldn&apos;t generate a puzzle
      </p>
      <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 12, color: 'var(--ink-soft)', textAlign: 'center' }}>
        Check that GROQ_API_KEY is set in .env.local
      </p>
      <button onClick={onRetry}
        className="rounded-2xl px-8 py-3.5 active:scale-95 transition-transform"
        style={{ background: 'var(--primary)', color: '#fff', border: 'none', boxShadow: '0 4px 0 var(--primary-deep)', fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>
        Try again
      </button>
    </div>
  );
}
