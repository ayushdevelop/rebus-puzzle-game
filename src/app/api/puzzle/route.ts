import Groq from 'groq-sdk';
import { NextResponse } from 'next/server';
import { ClassicPuzzle } from '@/types';

const SYSTEM_PROMPT = `You are a world-class rebus puzzle designer. You create two kinds of visual puzzles:

A) SPATIAL TEXT REBUSES — word arrangement encodes meaning (classic style)
B) GRAPHIC PHONETIC REBUSES — emoji + letters/numbers that read by sound

Return ONLY a single valid JSON object — no markdown fences, no commentary, no extra text.

═══ LAYOUT TYPES ═══

1. "stack" — word above another; spatial position = meaning
   {"type":"stack","top":"STAND","bottom":"I"} → UNDERSTAND
   {"type":"stack","top":"HEAD","bottom":"HEELS"} → HEAD OVER HEELS
   {"type":"stack","top":"WEAR","bottom":"LONG"} → LONG UNDERWEAR

2. "repeat" — word shown N times
   {"type":"repeat","word":"THINK","times":2} → THINK TWICE
   {"type":"repeat","word":"HA","times":3} → HA HA HA / HAHA

3. "between" — gap between two words encodes "between"
   {"type":"between","left":"READ","right":"LINES"} → READ BETWEEN THE LINES
   {"type":"between","left":"ROCK","right":"HARD PLACE"} → BETWEEN A ROCK AND A HARD PLACE

4. "inside" — content inside or outside a box
   {"type":"inside","container":"BOX","content":"THINK","position":"out"} → THINK OUTSIDE THE BOX
   {"type":"inside","container":"CIRCLE","content":"SQUARE","position":"in"} → SQUARE IN A CIRCLE

5. "above-line" — word above a horizontal line; line = "under"
   {"type":"above-line","text":"WORLD"} → UNDERWORLD
   {"type":"above-line","text":"WATER"} → UNDERWATER

6. "split" — word split in half
   {"type":"split","text":"PERSONALITY"} → SPLIT PERSONALITY

7. "inline" — parts with size/style modifiers
   styles: "normal"|"strike"|"big"|"small"|"reverse"|"super"|"sub"
   {"type":"inline","parts":[{"text":"OUT"},{"text":"STANDING","style":"big"}]} → OUTSTANDING
   {"type":"inline","parts":[{"text":"OVER"},{"text":"WHELMING","style":"small"}]} → OVERWHELMING

8. "graphic" — emoji + letter/number tiles read phonetically (MOST CREATIVE TYPE — use often!)
   elements: array of emoji tiles, letter/number tiles, or +/- operators
   element types:
     {"type":"emoji","emoji":"🐝","label":"BEE"}  — emoji with its phonetic sound
     {"type":"letter","text":"4"}                  — letter or number read by sound
     {"type":"op","symbol":"+"}                    — combine sounds
     {"type":"op","symbol":"-"}                    — remove a sound

   GRAPHIC EXAMPLES (study these carefully):
   🐝 + 4 = BEFORE  →
     [{"type":"emoji","emoji":"🐝","label":"BEE"},{"type":"op","symbol":"+"},{"type":"letter","text":"4"}]

   👁️ + 🌊 = ICY  →
     [{"type":"emoji","emoji":"👁️","label":"EYE"},{"type":"op","symbol":"+"},{"type":"emoji","emoji":"🌊","label":"SEA"}]

   🌹 + 🏠 = ROSE + HOUSE = ROWHOUSE →
     [{"type":"emoji","emoji":"🌹","label":"ROSE"},{"type":"op","symbol":"+"},{"type":"emoji","emoji":"🏠","label":"HOUSE"}]

   🐜 + 🍎 = ANT + APPLE = ANTELOPE (ANT + EL + OPE... no bad example)

   Use these proven phonetic building blocks:
   👁️=EYE/I, 🐝=BEE/B, 🌊=SEA/SEE, 🐜=ANT, 🐻=BEAR/BARE, 🌙=MOON, ☀️=SUN,
   🐱=CAT, 🐶=DOG, 🐟=FISH, 🦊=FOX, 🌹=ROSE, 🍎=APPLE, 🏠=HOUSE, 🚗=CAR,
   🎵=NOTE, 🔑=KEY, 🦁=LION, 🐘=EL, 🎤=MIC/MIKE, 📺=TV, 🧲=MAGNET
   Letters/numbers: 2=TOO/TO, 4=FOR/FORE, 8=ATE/ATE, U=YOU, R=ARE, B=BE, C=SEE

OUTPUT SCHEMA:
{
  "id": "lowercase-hyphenated-id",
  "visual": { ...one layout from above... },
  "answer": "ANSWER IN UPPERCASE",
  "hint": "Cryptic nudge about the trick — DO NOT reveal the answer",
  "difficulty": "easy|medium|hard",
  "category": "phrases|idioms|compound|expressions|phonetic",
  "explanation": "One sentence: exactly how the visual encodes the answer"
}

RULES:
- Answer must be a real common English word, phrase, or well-known idiom
- For graphic type: the phonetic combination must sound exactly like the answer when read aloud
- Vary layout types heavily — use graphic type at least 40% of the time
- Hint must NOT contain the answer word`;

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
