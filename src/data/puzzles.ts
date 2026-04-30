import { Puzzle } from '@/types';

export const PUZZLES: Puzzle[] = [
  // ── EASY ──────────────────────────────────────────────────────────────────
  {
    id: 'sunflower',
    clues: [
      { type: 'emoji', emoji: '☀️', word: 'sun' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '🌸', word: 'flower' },
    ],
    answer: 'SUNFLOWER',
    hint: '☀️ = SUN · 🌸 = FLOWER',
    difficulty: 'easy',
    category: 'nature',
  },
  {
    id: 'treehouse',
    clues: [
      { type: 'emoji', emoji: '🌲', word: 'tree' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '🏠', word: 'house' },
    ],
    answer: 'TREEHOUSE',
    hint: '🌲 = TREE · 🏠 = HOUSE',
    difficulty: 'easy',
    category: 'places',
  },
  {
    id: 'starfish',
    clues: [
      { type: 'emoji', emoji: '⭐', word: 'star' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '🐟', word: 'fish' },
    ],
    answer: 'STARFISH',
    hint: '⭐ = STAR · 🐟 = FISH',
    difficulty: 'easy',
    category: 'nature',
  },
  {
    id: 'moonlight',
    clues: [
      { type: 'emoji', emoji: '🌙', word: 'moon' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '💡', word: 'light' },
    ],
    answer: 'MOONLIGHT',
    hint: '🌙 = MOON · 💡 = LIGHT',
    difficulty: 'easy',
    category: 'nature',
  },
  {
    id: 'rainbow',
    clues: [
      { type: 'emoji', emoji: '🌧️', word: 'rain' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '🏹', word: 'bow' },
    ],
    answer: 'RAINBOW',
    hint: '🌧️ = RAIN · 🏹 = BOW',
    difficulty: 'easy',
    category: 'nature',
  },
  {
    id: 'seahorse',
    clues: [
      { type: 'emoji', emoji: '🌊', word: 'sea' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '🐴', word: 'horse' },
    ],
    answer: 'SEAHORSE',
    hint: '🌊 = SEA · 🐴 = HORSE',
    difficulty: 'easy',
    category: 'nature',
  },
  {
    id: 'snowball',
    clues: [
      { type: 'emoji', emoji: '❄️', word: 'snow' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '⚽', word: 'ball' },
    ],
    answer: 'SNOWBALL',
    hint: '❄️ = SNOW · ⚽ = BALL',
    difficulty: 'easy',
    category: 'fun',
  },
  {
    id: 'football',
    clues: [
      { type: 'emoji', emoji: '🦶', word: 'foot' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '⚽', word: 'ball' },
    ],
    answer: 'FOOTBALL',
    hint: '🦶 = FOOT · ⚽ = BALL',
    difficulty: 'easy',
    category: 'sports',
  },

  // ── MEDIUM ────────────────────────────────────────────────────────────────
  {
    id: 'butterfly',
    clues: [
      { type: 'emoji', emoji: '🧈', word: 'butter' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '✈️', word: 'fly' },
    ],
    answer: 'BUTTERFLY',
    hint: '🧈 = BUTTER · ✈️ = FLY',
    difficulty: 'medium',
    category: 'nature',
  },
  {
    id: 'dragonfly',
    clues: [
      { type: 'emoji', emoji: '🐉', word: 'dragon' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '✈️', word: 'fly' },
    ],
    answer: 'DRAGONFLY',
    hint: '🐉 = DRAGON · ✈️ = FLY',
    difficulty: 'medium',
    category: 'nature',
  },
  {
    id: 'heartbeat',
    clues: [
      { type: 'emoji', emoji: '❤️', word: 'heart' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '🥁', word: 'beat' },
    ],
    answer: 'HEARTBEAT',
    hint: '❤️ = HEART · 🥁 = BEAT',
    difficulty: 'medium',
    category: 'body',
  },
  {
    id: 'waterfall',
    clues: [
      { type: 'emoji', emoji: '💧', word: 'water' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '🍂', word: 'fall' },
    ],
    answer: 'WATERFALL',
    hint: '💧 = WATER · 🍂 = FALL',
    difficulty: 'medium',
    category: 'nature',
  },
  {
    id: 'bookworm',
    clues: [
      { type: 'emoji', emoji: '📚', word: 'book' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '🪱', word: 'worm' },
    ],
    answer: 'BOOKWORM',
    hint: '📚 = BOOK · 🪱 = WORM',
    difficulty: 'medium',
    category: 'fun',
  },
  {
    id: 'sandcastle',
    clues: [
      { type: 'emoji', emoji: '🏖️', word: 'sand' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '🏰', word: 'castle' },
    ],
    answer: 'SANDCASTLE',
    hint: '🏖️ = SAND · 🏰 = CASTLE',
    difficulty: 'medium',
    category: 'fun',
  },
  {
    id: 'nightfall',
    clues: [
      { type: 'emoji', emoji: '🌙', word: 'night' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '🍂', word: 'fall' },
    ],
    answer: 'NIGHTFALL',
    hint: '🌙 = NIGHT · 🍂 = FALL',
    difficulty: 'medium',
    category: 'nature',
  },
  {
    id: 'fireworks',
    clues: [
      { type: 'emoji', emoji: '🔥', word: 'fire' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '🔧', word: 'works' },
    ],
    answer: 'FIREWORKS',
    hint: '🔥 = FIRE · 🔧 = WORKS',
    difficulty: 'medium',
    category: 'fun',
  },
  {
    id: 'blackbird',
    clues: [
      { type: 'emoji', emoji: '⬛', word: 'black' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '🐦', word: 'bird' },
    ],
    answer: 'BLACKBIRD',
    hint: '⬛ = BLACK · 🐦 = BIRD',
    difficulty: 'medium',
    category: 'nature',
  },

  // ── HARD ──────────────────────────────────────────────────────────────────
  {
    id: 'brainstorm',
    clues: [
      { type: 'emoji', emoji: '🧠', word: 'brain' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '⛈️', word: 'storm' },
    ],
    answer: 'BRAINSTORM',
    hint: '🧠 = BRAIN · ⛈️ = STORM',
    difficulty: 'hard',
    category: 'mind',
  },
  {
    id: 'daydream',
    clues: [
      { type: 'emoji', emoji: '📅', word: 'day' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '💭', word: 'dream' },
    ],
    answer: 'DAYDREAM',
    hint: '📅 = DAY · 💭 = DREAM',
    difficulty: 'hard',
    category: 'mind',
  },
  {
    id: 'rockstar',
    clues: [
      { type: 'emoji', emoji: '🪨', word: 'rock' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '⭐', word: 'star' },
    ],
    answer: 'ROCKSTAR',
    hint: '🪨 = ROCK · ⭐ = STAR',
    difficulty: 'hard',
    category: 'music',
  },
  {
    id: 'keystone',
    clues: [
      { type: 'emoji', emoji: '🔑', word: 'key' },
      { type: 'operator', symbol: '+' },
      { type: 'emoji', emoji: '🗿', word: 'stone' },
    ],
    answer: 'KEYSTONE',
    hint: '🔑 = KEY · 🗿 = STONE',
    difficulty: 'hard',
    category: 'architecture',
  },
];

export function getPuzzleById(id: string): Puzzle | undefined {
  return PUZZLES.find((p) => p.id === id);
}

export function getDailyPuzzle(): Puzzle {
  const dayIndex = Math.floor(Date.now() / 86_400_000) % PUZZLES.length;
  return PUZZLES[dayIndex];
}
