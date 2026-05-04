export type Difficulty = 'easy' | 'medium' | 'hard';

export type ClueElement =
  | { type: 'emoji'; emoji: string; word: string }
  | { type: 'operator'; symbol: '+' | '-' }
  | { type: 'text'; value: string };

export interface Puzzle {
  id: string;
  clues: ClueElement[];
  answer: string;           // uppercase
  hint: string;             // e.g. "☀️ = SUN, 🌸 = FLOWER"
  difficulty: Difficulty;
  category: string;
}

// ── Classic text-based rebus puzzles (spatial/visual word puzzles) ──────────

export type InlinePart = {
  text: string;
  style?: 'normal' | 'strike' | 'super' | 'sub' | 'big' | 'small' | 'reverse';
};

export type GraphicElement =
  | { type: 'emoji';  emoji: string; label: string }
  | { type: 'letter'; text: string }
  | { type: 'op';     symbol: '+' | '-' | '=' };

export type ClassicVisual =
  | { type: 'stack';      top: string; bottom: string }
  | { type: 'repeat';     word: string; times: number }
  | { type: 'between';    left: string; right: string }
  | { type: 'inside';     container: string; content: string; position: 'in' | 'out' }
  | { type: 'above-line'; text: string }
  | { type: 'split';      text: string }
  | { type: 'inline';     parts: InlinePart[] }
  | { type: 'graphic';    elements: GraphicElement[] };

export interface ClassicPuzzle {
  id: string;
  visual: ClassicVisual;
  answer: string;       // uppercase, spaces allowed
  hint: string;
  difficulty: Difficulty;
  category: string;
  explanation: string;  // e.g. "'I' is physically under 'STAND' → UNDERSTAND"
}

// ── Shared game types ────────────────────────────────────────────────────────

export type GameStatus = 'idle' | 'playing' | 'paused' | 'won' | 'lost';

export interface GameState {
  puzzleId: string;
  typed: string;
  pastGuesses: string[];
  hintsUsed: number;
  revealedIndices: number[];
  startedAt: number;
  elapsedMs: number;
  status: GameStatus;
}

export interface PlayerStats {
  streak: number;
  lastSolvedDate: string | null;
  totalSolved: number;
  totalAttempts: number;
  history: { puzzleId: string; date: string; timeMs: number; hintsUsed: number }[];
}
