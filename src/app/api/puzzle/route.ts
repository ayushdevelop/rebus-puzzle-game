import Groq from 'groq-sdk';
import { NextResponse } from 'next/server';
import { ClassicPuzzle } from '@/types';

const SYSTEM_PROMPT = `You are an expert classic rebus puzzle designer. You create text-based spatial puzzles where the VISUAL ARRANGEMENT of words/letters encodes a common English phrase or compound word.

These puzzles work through spatial relationships: a word placed ABOVE another implies "over", BELOW implies "under", text INSIDE a box implies "inside", etc.

Return ONLY a single valid JSON object — no markdown fences, no commentary, no extra text.

VISUAL LAYOUT TYPES:

1. "stack" — one word above another; the spatial position encodes meaning
   {"type":"stack","top":"STAND","bottom":"I"}   → UNDERSTAND  (I is under STAND)
   {"type":"stack","top":"MAN","bottom":"BOARD"}  → MAN OVERBOARD
   {"type":"stack","top":"HEAD","bottom":"HEELS"} → HEAD OVER HEELS
   {"type":"stack","top":"WEAR","bottom":"LONG"}  → LONG UNDERWEAR

2. "repeat" — word shown multiple times
   {"type":"repeat","word":"THINK","times":2} → THINK TWICE
   {"type":"repeat","word":"EVER","times":4}  → FOREVER AND EVER

3. "between" — left word, gap, right word; gap = "between"
   {"type":"between","left":"READ","right":"LINES"}      → READ BETWEEN THE LINES
   {"type":"between","left":"ROCK","right":"HARD PLACE"} → BETWEEN A ROCK AND A HARD PLACE

4. "inside" — word inside or outside a drawn box
   {"type":"inside","container":"BOX","content":"THINK","position":"out"} → THINK OUTSIDE THE BOX
   {"type":"inside","container":"LINES","content":"READ","position":"in"} → READ BETWEEN THE LINES

5. "above-line" — word above a horizontal rule; rule encodes "under"
   {"type":"above-line","text":"WORLD"}  → UNDERWORLD
   {"type":"above-line","text":"COVER"}  → UNDERCOVER
   {"type":"above-line","text":"WATER"}  → UNDERWATER

6. "split" — word visually split in half
   {"type":"split","text":"PERSONALITY"} → SPLIT PERSONALITY
   {"type":"split","text":"DECISION"}    → SPLIT DECISION

7. "inline" — sequence of parts with optional styles
   styles: "normal" | "strike" | "big" | "small" | "reverse" | "super" | "sub"
   {"type":"inline","parts":[{"text":"OUT"},{"text":"STANDING","style":"big"}]} → OUTSTANDING
   {"type":"inline","parts":[{"text":"OVER"},{"text":"WHELMING","style":"small"}]} → OVERWHELMING

OUTPUT SCHEMA (strict JSON, one object):
{
  "id": "lowercase-hyphenated-id",
  "visual": { ...one layout above... },
  "answer": "ANSWER IN UPPERCASE",
  "hint": "Gentle nudge about the spatial trick, not the answer",
  "difficulty": "easy|medium|hard",
  "category": "phrases|idioms|compound|expressions",
  "explanation": "One sentence: how the visual encodes the answer"
}

RULES:
- Answer must be a real, common English word or well-known idiom
- Visual must logically encode the answer — solver should say "of course!" when they get it
- Vary layout types — do NOT always use "stack"
- Hint must not reveal the answer`;

function extractJson(text: string): string {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenced) return fenced[1].trim();
  const start = text.indexOf('{');
  const end   = text.lastIndexOf('}');
  if (start !== -1 && end !== -1) return text.slice(start, end + 1);
  return text.trim();
}

export async function POST(req: Request) {
  if (!process.env.GROQ_API_KEY) {
    return NextResponse.json({ error: 'GROQ_API_KEY not set in .env.local' }, { status: 500 });
  }

  const body = await req.json().catch(() => ({}));
  const difficulty: string = body.difficulty ?? 'medium';
  const exclude: string[]  = Array.isArray(body.exclude) ? body.exclude : [];

  const userMsg = [
    `Generate a ${difficulty} classic rebus puzzle.`,
    exclude.length ? `Do NOT reuse these answers: ${exclude.join(', ')}.` : '',
    'Return only the JSON object.',
  ].filter(Boolean).join(' ');

  try {
    const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

    const completion = await client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      max_tokens: 512,
      temperature: 0.9,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user',   content: userMsg },
      ],
    });

    const raw  = completion.choices[0]?.message?.content ?? '';
    const json = extractJson(raw);

    let puzzle: ClassicPuzzle;
    try {
      puzzle = JSON.parse(json) as ClassicPuzzle;
    } catch {
      return NextResponse.json({ error: 'Failed to parse puzzle JSON', raw }, { status: 500 });
    }

    return NextResponse.json(puzzle);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
