'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ClassicPuzzle, Difficulty } from '@/types';
import {
  recordWin, recordAttempt,
  getCachedDailyPuzzle, cacheDailyPuzzle, isDailyCompleted, markDailyCompleted,
  getLevelCounts, incrementLevelCount, LevelCounts,
} from '@/lib/storage';
import LetterSlots from './LetterSlots';
import WinModal from './WinModal';
import ClassicRebusDisplay from './ClassicRebusDisplay';

type Tab    = 'daily' | 'levels';
type Status = 'loading' | 'playing' | 'paused' | 'won' | 'revealed' | 'error' | 'daily-done';

const DIFF_BG: Record<Difficulty, string> = {
  easy:   '#f0f0f0',
  medium: '#e0e0e0',
  hard:   '#cccccc',
};

export default function AIGameScreen() {
  const inputRef = useRef<HTMLInputElement>(null);

  // ── tab & difficulty ──────────────────────────────────────────────────────
  const [activeTab,    setActiveTab]    = useState<Tab>('daily');
  const [difficulty,   setDifficulty]   = useState<Difficulty>('medium');
  const [levelCounts,  setLevelCounts]  = useState<LevelCounts>({ easy: 0, medium: 0, hard: 0 });

  // ── puzzle state ──────────────────────────────────────────────────────────
  const [puzzle,       setPuzzle]       = useState<ClassicPuzzle | null>(null);
  const [status,       setStatus]       = useState<Status>('loading');
  const [typed,        setTyped]        = useState('');
  const [pastGuesses,  setPastGuesses]  = useState<string[]>([]);
  const [shaking,      setShaking]      = useState(false);
  const [showWin,      setShowWin]      = useState(false);
  const [showHint,     setShowHint]     = useState(false);
  const [usedAnswers,  setUsedAnswers]  = useState<string[]>([]);

  // ── fetch helpers ─────────────────────────────────────────────────────────
  function resetGameState() {
    setTyped('');
    setPastGuesses([]);
    setShaking(false);
    setShowWin(false);
    setShowHint(false);
  }

  const fetchDaily = useCallback(async () => {
    // check completion first
    if (isDailyCompleted()) { setStatus('daily-done'); return; }

    const cached = getCachedDailyPuzzle();
    if (cached) {
      resetGameState();
      setPuzzle(cached);
      setStatus('playing');
      return;
    }

    setStatus('loading');
    resetGameState();
    try {
      const res = await fetch('/api/puzzle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ difficulty: 'medium', exclude: [] }),
      });
      if (!res.ok) throw new Error('API error');
      const data: ClassicPuzzle = await res.json();
      cacheDailyPuzzle(data);
      setPuzzle(data);
      setStatus('playing');
    } catch {
      setStatus('error');
    }
  }, []);

  const fetchLevelPuzzle = useCallback(async (diff: Difficulty, exclude: string[]) => {
    setStatus('loading');
    resetGameState();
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

  // ── tab switching ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (activeTab === 'daily') {
      fetchDaily();
    } else {
      setUsedAnswers([]);
      fetchLevelPuzzle(difficulty, []);
      setLevelCounts(getLevelCounts());
    }
  }, [activeTab]); // eslint-disable-line

  // init on mount
  useEffect(() => {
    fetchDaily();
    setLevelCounts(getLevelCounts());
  }, []); // eslint-disable-line

  useEffect(() => {
    if (status === 'playing') inputRef.current?.focus();
  }, [status]);

  // ── difficulty change (levels tab only) ───────────────────────────────────
  const handleDifficultyChange = (d: Difficulty) => {
    if (d === difficulty && status === 'playing') return;
    setDifficulty(d);
    setUsedAnswers([]);
    fetchLevelPuzzle(d, []);
  };

  // ── derived ───────────────────────────────────────────────────────────────
  const answer       = puzzle ? puzzle.answer.replace(/\s/g, '') : '';
  const maxTyped     = answer.length;
  const canShowAnswer = pastGuesses.length >= 1;
  const isRevealed   = status === 'revealed';
  const isActive     = status === 'playing' || status === 'paused';

  const displayLetters = answer.split('').map((_, i) => ({
    char: typed[i] ?? '',
    locked: false,
  }));

  // ── submit ────────────────────────────────────────────────────────────────
  const handleSubmit = () => {
    if (status !== 'playing' || !typed || !puzzle) return;
    if (typed.toUpperCase() === answer.toUpperCase()) {
      setStatus('won');
      recordWin(puzzle.id, 0, showHint ? 1 : 0);
      if (activeTab === 'daily') {
        markDailyCompleted();
      } else {
        incrementLevelCount(difficulty);
        setLevelCounts(getLevelCounts());
        setUsedAnswers(p => [...p, puzzle.answer]);
      }
      setTimeout(() => setShowWin(true), 400);
    } else {
      recordAttempt();
      setPastGuesses(p => [typed, ...p]);
      setTyped('');
      setShaking(true);
      setTimeout(() => setShaking(false), 550);
    }
  };

  const handleShowAnswer = () => {
    if (pastGuesses.length === 0 || !puzzle) return;
    setStatus('revealed');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (status !== 'playing') return;
    setTyped(e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, maxTyped));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit();
  };

  const handleNext = () => {
    if (activeTab === 'daily') {
      setStatus('daily-done');
    } else {
      fetchLevelPuzzle(difficulty, usedAnswers);
    }
  };

  const handleRetry = () => {
    if (activeTab === 'daily') fetchDaily();
    else fetchLevelPuzzle(difficulty, usedAnswers);
  };

  // ── special screens ───────────────────────────────────────────────────────
  const showLoading  = !puzzle || status === 'loading';
  const showError    = status === 'error';
  const showDailyDone = status === 'daily-done';

  return (
    <div className="flex flex-col h-screen select-none" style={{ background: 'var(--bg)' }}>

      {/* ── header ── */}
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <div style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 900, fontSize: 22, color: 'var(--ink)' }}>
          Rebus
        </div>
        <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 12, color: 'var(--ink-soft)' }}>
          {status === 'paused' ? 'Paused' : isRevealed ? 'Revealed' : ''}
        </div>
        <button
          onClick={() => setStatus(s => s === 'playing' ? 'paused' : 'playing')}
          disabled={!isActive}
          className="w-9 h-9 rounded-xl flex items-center justify-center disabled:opacity-30"
          style={{ background: 'var(--surface)', border: '1.5px solid var(--border)', cursor: 'pointer' }}
          aria-label={status === 'paused' ? 'Resume' : 'Pause'}
        >
          {status === 'paused'
            ? <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            : <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
          }
        </button>
      </div>

      {/* ── tab bar ── */}
      <div className="flex px-5 mb-3" style={{ gap: 0 }}>
        {(['daily', 'levels'] as Tab[]).map(tab => (
          <button
            key={tab}
            onClick={() => { if (tab !== activeTab) setActiveTab(tab); }}
            style={{
              flex: 1,
              paddingBottom: 8,
              paddingTop: 4,
              background: 'transparent',
              border: 'none',
              borderBottom: `2.5px solid ${tab === activeTab ? 'var(--ink)' : 'var(--border)'}`,
              fontFamily: 'Nunito, system-ui, sans-serif',
              fontWeight: tab === activeTab ? 800 : 600,
              fontSize: 13,
              color: tab === activeTab ? 'var(--ink)' : 'var(--ink-soft)',
              cursor: 'pointer',
              textTransform: 'capitalize',
              letterSpacing: 0.3,
              transition: 'color 0.15s, border-color 0.15s',
            }}
          >
            {tab === 'daily' ? 'Daily' : 'Practice'}
          </button>
        ))}
      </div>

      {/* ── levels: permanent difficulty selector ── */}
      {activeTab === 'levels' && (
        <div className="px-5 mb-3">
          <div className="flex gap-2">
            {(['easy', 'medium', 'hard'] as Difficulty[]).map(d => (
              <button
                key={d}
                onClick={() => handleDifficultyChange(d)}
                style={{
                  flex: 1,
                  paddingTop: 8,
                  paddingBottom: 8,
                  borderRadius: 12,
                  background: d === difficulty ? 'var(--ink)' : DIFF_BG[d],
                  color: d === difficulty ? '#fff' : 'var(--ink)',
                  border: 'none',
                  fontFamily: 'Nunito, system-ui, sans-serif',
                  fontWeight: 800,
                  fontSize: 12,
                  cursor: 'pointer',
                  transition: 'background 0.15s',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <span style={{ textTransform: 'capitalize' }}>{d}</span>
                <span style={{ fontSize: 10, fontWeight: 600, opacity: 0.7 }}>
                  {levelCounts[d]} solved
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── daily: date label ── */}
      {activeTab === 'daily' && !showLoading && !showError && !showDailyDone && (
        <div className="px-5 mb-1">
          <span style={{ fontSize: 11, color: 'var(--ink-soft)', fontFamily: 'Inter, system-ui, sans-serif' }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </span>
        </div>
      )}

      {/* ── body ── */}
      {showLoading ? (
        <LoadingScreen />
      ) : showError ? (
        <ErrorScreen onRetry={handleRetry} />
      ) : showDailyDone ? (
        <DailyDoneScreen />
      ) : (
        <>
          {/* puzzle card */}
          <div className="mx-5 rounded-3xl p-6 flex flex-col items-center"
            style={{
              background: 'var(--surface)', border: '1.5px solid var(--border)',
              boxShadow: '0 4px 24px -12px rgba(0,0,0,0.12)', minHeight: 160, justifyContent: 'center',
            }}
          >
            <p style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 700, fontSize: 10, color: 'var(--ink-soft)', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 18 }}>
              What phrase does this say?
            </p>

            {status === 'paused'
              ? <span style={{ fontSize: 36 }}>⏸</span>
              : <ClassicRebusDisplay visual={puzzle!.visual} />
            }

            {/* difficulty tag */}
            {puzzle && (
              <div style={{ marginTop: 16 }}>
                <span className="px-3 py-1 rounded-full text-xs capitalize"
                  style={{ background: DIFF_BG[puzzle.difficulty], color: 'var(--ink)', fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 700 }}>
                  {puzzle.difficulty}
                </span>
              </div>
            )}

            {/* hint text */}
            {showHint && puzzle && (
              <div className="mt-4 px-4 py-2 rounded-2xl fade-up w-full"
                style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}>
                <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 12, color: 'var(--ink-soft)', textAlign: 'center', lineHeight: 1.5 }}>
                  💡 {puzzle.hint}
                </p>
              </div>
            )}
          </div>

          {/* revealed answer */}
          {isRevealed && puzzle && (
            <div className="mx-5 mt-3 rounded-2xl p-4 fade-up"
              style={{ background: 'var(--ink)', border: '1.5px solid var(--ink)' }}>
              <p style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 900, fontSize: 22, color: '#ffffff', textAlign: 'center', marginBottom: 4 }}>
                {puzzle.answer}
              </p>
              <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: '#aaaaaa', textAlign: 'center', lineHeight: 1.5 }}>
                {puzzle.explanation}
              </p>
            </div>
          )}

          {/* letter slots */}
          {!isRevealed && (
            <div className="px-5 pt-4">
              <p style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 700, fontSize: 10, color: 'var(--ink-soft)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10, textAlign: 'center' }}>
                Your answer
              </p>
              <LetterSlots
                letters={displayLetters}
                shaking={shaking}
                onClick={() => inputRef.current?.focus()}
              />
              <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: 'var(--ink-soft)', marginTop: 8, textAlign: 'center' }}>
                {puzzle!.answer.length} letters · type your guess
              </p>
            </div>
          )}

          {/* wrong guesses */}
          {pastGuesses.length > 0 && (
            <div className="px-5 pt-3 flex flex-wrap gap-1.5 justify-center fade-up">
              {pastGuesses.slice(0, 5).map((g, i) => (
                <span key={i} className="px-2.5 py-0.5 rounded-full text-xs line-through"
                  style={{ background: '#f0f0f0', color: '#888888', fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 700 }}>
                  {g}
                </span>
              ))}
            </div>
          )}

          <div className="flex-1" />

          {/* ── action area ── */}
          {isRevealed ? (
            <div className="px-5 pb-8 pt-4">
              <button onClick={handleNext}
                className="w-full rounded-2xl py-3.5 transition-transform active:scale-95"
                style={{ background: 'var(--ink)', color: '#fff', border: 'none', boxShadow: '0 4px 0 var(--primary-deep)', fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>
                {activeTab === 'daily' ? 'See you tomorrow →' : 'Next puzzle →'}
              </button>
            </div>
          ) : (
            <div className="px-5 pb-8 pt-4 flex flex-col gap-2.5">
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
                    background: 'var(--ink)', color: '#fff', border: 'none',
                    boxShadow: '0 4px 0 var(--primary-deep)',
                    fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 14,
                    cursor: status !== 'playing' || !typed ? 'not-allowed' : 'pointer',
                  }}
                >
                  Submit
                </button>
              </div>

              <button
                onClick={handleShowAnswer}
                disabled={!canShowAnswer || status !== 'playing'}
                className="w-full rounded-2xl py-2.5 transition-opacity disabled:opacity-30"
                style={{
                  background: 'transparent',
                  border: `1.5px solid ${canShowAnswer ? 'var(--ink)' : 'var(--border)'}`,
                  color: canShowAnswer ? 'var(--ink)' : 'var(--ink-soft)',
                  fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 700, fontSize: 13,
                  cursor: canShowAnswer && status === 'playing' ? 'pointer' : 'not-allowed',
                }}
              >
                {canShowAnswer ? 'Show answer' : 'Show answer (guess first)'}
              </button>
            </div>
          )}
        </>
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

      {showWin && puzzle && (
        <WinModal
          puzzle={{ id: puzzle.id, answer: puzzle.answer, difficulty: puzzle.difficulty, category: puzzle.category, clues: [], hint: puzzle.hint }}
          hintsUsed={showHint ? 1 : 0}
          onNext={handleNext}
          onClose={() => setShowWin(false)}
          nextLabel={activeTab === 'daily' ? 'See you tomorrow →' : 'Next puzzle →'}
        />
      )}
    </div>
  );
}

// ── sub-screens ───────────────────────────────────────────────────────────────

function LoadingScreen() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center gap-5">
      <div style={{
        width: 44, height: 44, borderRadius: '50%',
        border: '3px solid var(--border)', borderTopColor: 'var(--ink)',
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
    <div className="flex flex-col flex-1 items-center justify-center gap-4 px-8">
      <p style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 17, color: 'var(--ink)', textAlign: 'center' }}>
        Couldn&apos;t generate a puzzle
      </p>
      <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 12, color: 'var(--ink-soft)', textAlign: 'center' }}>
        Check that GROQ_API_KEY is set correctly
      </p>
      <button onClick={onRetry}
        className="rounded-2xl px-8 py-3.5 active:scale-95 transition-transform"
        style={{ background: 'var(--ink)', color: '#fff', border: 'none', boxShadow: '0 4px 0 var(--primary-deep)', fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>
        Try again
      </button>
    </div>
  );
}

function DailyDoneScreen() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center gap-4 px-8">
      <div style={{ fontSize: 52 }}>✓</div>
      <p style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 900, fontSize: 20, color: 'var(--ink)', textAlign: 'center' }}>
        Daily complete!
      </p>
      <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 13, color: 'var(--ink-soft)', textAlign: 'center', lineHeight: 1.6 }}>
        You&apos;ve already solved today&apos;s puzzle.<br />
        Come back tomorrow for a new one.
      </p>
      <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: 'var(--ink-soft)' }}>
        Switch to <strong>Practice</strong> for more puzzles.
      </p>
    </div>
  );
}
