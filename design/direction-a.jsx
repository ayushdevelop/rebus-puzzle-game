// Direction A — "Soft Pastel"
// Cream base, peach + lavender accents, very rounded, friendly Nunito display.
// Most Duolingo-like of the three. Defaults to grid size 4×4.

const A_TOKENS = {
  bg: '#fbf6ee',          // warm cream
  surface: '#ffffff',
  ink: '#2a2520',
  inkSoft: '#7a6f64',
  border: '#efe6d6',
  primary: '#f6a17a',     // peach
  primaryDeep: '#e88858',
  secondary: '#bfa9e0',   // lavender
  mint: '#9ed1b3',
  yellow: '#f8d878',
  display: '"Nunito", system-ui, sans-serif',
  ui: '"Inter", system-ui, sans-serif',
};

function A_PillButton({ children, color, fg = '#fff', shadow, full, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: full ? '100%' : 'auto',
      background: color || A_TOKENS.primary,
      color: fg,
      border: 'none',
      borderRadius: 999,
      padding: '14px 22px',
      fontFamily: A_TOKENS.display,
      fontWeight: 800,
      fontSize: 15,
      letterSpacing: 0.2,
      cursor: 'pointer',
      boxShadow: shadow || `0 4px 0 ${A_TOKENS.primaryDeep}`,
    }}>{children}</button>
  );
}

const ANSWERS_A = { 3: 'FOG', 4: 'MOON', 6: 'MIRROR' };

// ─── Screen 1: Home ────────────────────────────────────────────────────────
function A_Home({ gridSize = 4 }) {
  return (
    <div style={{ height: '100%', background: A_TOKENS.bg, fontFamily: A_TOKENS.ui, color: A_TOKENS.ink, display: 'flex', flexDirection: 'column' }}>
      <StatusBar color={A_TOKENS.ink} />
      <div style={{ padding: '8px 22px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 36, height: 36, borderRadius: 12, background: A_TOKENS.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: A_TOKENS.display, fontWeight: 900, fontSize: 18, boxShadow: `0 3px 0 ${A_TOKENS.primaryDeep}` }}>P</div>
          <div style={{ fontFamily: A_TOKENS.display, fontWeight: 800, fontSize: 18 }}>Puzzly</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#fff', padding: '6px 12px', borderRadius: 999, border: `1px solid ${A_TOKENS.border}` }}>
          <span style={{ color: '#e88858' }}><Icon.flame s={14} /></span>
          <span style={{ fontFamily: A_TOKENS.display, fontWeight: 800, fontSize: 13 }}>7</span>
        </div>
      </div>

      <div style={{ padding: '18px 22px 4px' }}>
        <div style={{ fontFamily: A_TOKENS.display, fontWeight: 900, fontSize: 26, lineHeight: 1.1 }}>Hi, Maya 👋</div>
        <div style={{ color: A_TOKENS.inkSoft, fontSize: 13, marginTop: 4 }}>Today's brain teaser is ready.</div>
      </div>

      {/* Daily card */}
      <div style={{ margin: '14px 22px 0', padding: 16, background: '#fff', borderRadius: 24, border: `1px solid ${A_TOKENS.border}`, boxShadow: '0 8px 24px -16px rgba(40,30,20,0.18)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ fontFamily: A_TOKENS.display, fontWeight: 800, fontSize: 12, letterSpacing: 0.6, textTransform: 'uppercase', color: A_TOKENS.primaryDeep }}>Daily Teaser</div>
          <div style={{ fontFamily: A_TOKENS.ui, fontSize: 11, color: A_TOKENS.inkSoft }}>Apr 25</div>
        </div>
        <PuzzlePlaceholder label="daily.image" tone="peach" radius={16} style={{ width: '100%', height: 130 }} />
        <div style={{ marginTop: 12, fontFamily: A_TOKENS.display, fontWeight: 800, fontSize: 16 }}>The Hidden Window</div>
        <div style={{ color: A_TOKENS.inkSoft, fontSize: 12, marginTop: 2 }}>{ANSWERS_A[gridSize].length}-letter answer · ~3 min</div>
        <div style={{ marginTop: 12 }}>
          <A_PillButton full color={A_TOKENS.primary}>Start puzzle  →</A_PillButton>
        </div>
      </div>

      {/* Category chips */}
      <div style={{ padding: '18px 22px 8px', fontFamily: A_TOKENS.display, fontWeight: 800, fontSize: 14 }}>More to play</div>
      <div style={{ padding: '0 22px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {[
          { t: 'Spot it', s: '12 puzzles', tone: 'mint', c: A_TOKENS.mint },
          { t: 'Patterns', s: '8 puzzles', tone: 'lavender', c: A_TOKENS.secondary },
          { t: 'Logic', s: '6 puzzles', tone: 'cream', c: A_TOKENS.yellow },
          { t: 'Visual', s: '14 puzzles', tone: 'blush', c: '#f0a8b8' },
        ].map((c, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 18, padding: 10, border: `1px solid ${A_TOKENS.border}` }}>
            <PuzzlePlaceholder label={c.t.toLowerCase()} tone={c.tone} radius={12} style={{ width: '100%', height: 60 }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
              <div>
                <div style={{ fontFamily: A_TOKENS.display, fontWeight: 800, fontSize: 13 }}>{c.t}</div>
                <div style={{ color: A_TOKENS.inkSoft, fontSize: 10 }}>{c.s}</div>
              </div>
              <div style={{ width: 22, height: 22, borderRadius: 999, background: c.c, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                <Icon.arrow s={12} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ flex: 1 }} />
      <A_TabBar active="home" />
    </div>
  );
}

// ─── Screen 2: Active puzzle (gameplay) ────────────────────────────────────
// Player looks at the image and types an English word/phrase that solves it.
// Letter slots show how many letters the answer has; a few are pre-filled to
// suggest in-progress state. Hint reveals one letter.
function A_Game({ gridSize = 4 }) {
  // gridSize prop is reused as the answer length for variety across tweaks.
  // 3 → "FOG", 4 → "MOON", 6 → "MIRROR".
  const ANSWERS = { 3: 'FOG', 4: 'MOON', 6: 'MIRROR' };
  const answer = ANSWERS[gridSize] || 'MOON';
  const filled = { 0: answer[0], 2: answer[2] }; // mock partial progress
  return (
    <div style={{ height: '100%', background: A_TOKENS.bg, fontFamily: A_TOKENS.ui, color: A_TOKENS.ink, display: 'flex', flexDirection: 'column' }}>
      <StatusBar color={A_TOKENS.ink} />
      <div style={{ padding: '6px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button style={{ width: 38, height: 38, borderRadius: 12, background: '#fff', border: `1px solid ${A_TOKENS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Icon.back s={18} />
        </button>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: A_TOKENS.display, fontWeight: 800, fontSize: 14 }}>Puzzle #042</div>
          <div style={{ fontFamily: A_TOKENS.ui, fontSize: 11, color: A_TOKENS.inkSoft }}>What does this picture say?</div>
        </div>
        <button style={{ width: 38, height: 38, borderRadius: 12, background: '#fff', border: `1px solid ${A_TOKENS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Icon.pause s={16} />
        </button>
      </div>

      {/* Hero image — the puzzle */}
      <div style={{ padding: '16px 22px 0' }}>
        <PuzzlePlaceholder label="puzzle.image" tone="peach" radius={22} style={{ width: '100%', aspectRatio: '4 / 3', boxShadow: '0 8px 24px -16px rgba(40,30,20,0.25)' }} />
      </div>

      {/* Answer slots */}
      <div style={{ padding: '20px 22px 0', textAlign: 'center' }}>
        <div style={{ fontFamily: A_TOKENS.display, fontWeight: 700, fontSize: 11, color: A_TOKENS.inkSoft, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>Your answer</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
          {answer.split('').map((ch, i) => {
            const ltr = filled[i];
            return (
              <div key={i} style={{
                width: 36, height: 44,
                background: ltr ? A_TOKENS.primary : '#fff',
                color: ltr ? '#fff' : A_TOKENS.ink,
                border: `1.5px solid ${ltr ? A_TOKENS.primaryDeep : A_TOKENS.border}`,
                borderRadius: 10,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: A_TOKENS.display, fontWeight: 900, fontSize: 18,
                boxShadow: ltr ? `0 3px 0 ${A_TOKENS.primaryDeep}` : 'none',
              }}>{ltr || ''}</div>
            );
          })}
        </div>
        <div style={{ fontSize: 11, color: A_TOKENS.inkSoft, marginTop: 10 }}>{answer.length} letters · type your guess</div>
      </div>

      <div style={{ flex: 1 }} />

      {/* Action row */}
      <div style={{ padding: '0 22px 14px', display: 'flex', gap: 10 }}>
        <button style={{ flex: 1, background: '#fff', border: `1px solid ${A_TOKENS.border}`, borderRadius: 16, padding: '13px 14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: A_TOKENS.display, fontWeight: 800, fontSize: 13, color: A_TOKENS.ink, cursor: 'pointer' }}>
          <span style={{ color: A_TOKENS.primaryDeep }}><Icon.bulb s={16} /></span> Reveal a letter
          <span style={{ marginLeft: 4, padding: '1px 7px', background: A_TOKENS.bg, borderRadius: 999, fontSize: 11, color: A_TOKENS.inkSoft }}>2</span>
        </button>
        <button style={{ background: A_TOKENS.primary, color: '#fff', border: 'none', borderRadius: 16, padding: '0 22px', fontFamily: A_TOKENS.display, fontWeight: 800, fontSize: 13, cursor: 'pointer', boxShadow: `0 4px 0 ${A_TOKENS.primaryDeep}` }}>
          Submit
        </button>
      </div>

      {/* Mini keyboard hint */}
      <div style={{ padding: '0 22px 14px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 4 }}>
          {'QWERTYUIOP'.split('').map(k => (
            <div key={k} style={{ flex: 1, height: 32, background: '#fff', border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: A_TOKENS.display, fontWeight: 700, fontSize: 12, color: A_TOKENS.ink }}>{k}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Screen 3: Progress / Stats ────────────────────────────────────────────
function A_Stats() {
  const days = ['M','T','W','T','F','S','S'];
  const heights = [40, 65, 30, 80, 55, 95, 70];
  return (
    <div style={{ height: '100%', background: A_TOKENS.bg, fontFamily: A_TOKENS.ui, color: A_TOKENS.ink, display: 'flex', flexDirection: 'column' }}>
      <StatusBar color={A_TOKENS.ink} />
      <div style={{ padding: '8px 22px 0', fontFamily: A_TOKENS.display, fontWeight: 900, fontSize: 22 }}>Your progress</div>
      <div style={{ padding: '2px 22px 0', color: A_TOKENS.inkSoft, fontSize: 12 }}>You're on a 7-day streak — keep it going.</div>

      {/* Streak hero */}
      <div style={{ margin: '16px 22px 0', padding: 18, background: A_TOKENS.primary, borderRadius: 24, color: '#fff', display: 'flex', alignItems: 'center', gap: 14, boxShadow: `0 6px 0 ${A_TOKENS.primaryDeep}` }}>
        <div style={{ width: 56, height: 56, borderRadius: 18, background: 'rgba(255,255,255,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon.flame s={28} c="#fff" />
        </div>
        <div>
          <div style={{ fontFamily: A_TOKENS.display, fontWeight: 900, fontSize: 28, lineHeight: 1 }}>7 days</div>
          <div style={{ fontSize: 12, opacity: 0.9, marginTop: 2 }}>Current streak</div>
        </div>
      </div>

      {/* Stat tiles */}
      <div style={{ padding: '14px 22px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {[
          { v: '42', l: 'Solved', c: A_TOKENS.mint },
          { v: '2:14', l: 'Avg time', c: A_TOKENS.secondary },
          { v: '88%', l: 'No-hint', c: A_TOKENS.yellow },
        ].map((s, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 18, padding: 12, border: `1px solid ${A_TOKENS.border}` }}>
            <div style={{ width: 8, height: 8, borderRadius: 999, background: s.c, marginBottom: 8 }} />
            <div style={{ fontFamily: A_TOKENS.display, fontWeight: 900, fontSize: 18 }}>{s.v}</div>
            <div style={{ color: A_TOKENS.inkSoft, fontSize: 10, marginTop: 1 }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Weekly bar chart */}
      <div style={{ margin: '18px 22px 0', background: '#fff', borderRadius: 22, border: `1px solid ${A_TOKENS.border}`, padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontFamily: A_TOKENS.display, fontWeight: 800, fontSize: 13 }}>This week</div>
          <div style={{ fontSize: 11, color: A_TOKENS.inkSoft }}>minutes / day</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 100 }}>
          {heights.map((h, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{ width: '100%', height: `${h}%`, background: i === 5 ? A_TOKENS.primary : A_TOKENS.border, borderRadius: 8, transition: 'height .3s' }} />
              <div style={{ fontSize: 10, color: A_TOKENS.inkSoft, fontFamily: A_TOKENS.display, fontWeight: 700 }}>{days[i]}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements row */}
      <div style={{ padding: '18px 22px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontFamily: A_TOKENS.display, fontWeight: 800, fontSize: 13 }}>Badges</div>
        <div style={{ color: A_TOKENS.inkSoft, fontSize: 11 }}>3 of 12</div>
      </div>
      <div style={{ padding: '0 22px', display: 'flex', gap: 10 }}>
        {[
          { c: A_TOKENS.primary, ic: 'flame', earned: true },
          { c: A_TOKENS.secondary, ic: 'trophy', earned: true },
          { c: A_TOKENS.mint, ic: 'check', earned: true },
          { c: A_TOKENS.border, ic: 'lock', earned: false },
        ].map((b, i) => {
          const I = Icon[b.ic];
          return (
            <div key={i} style={{ flex: 1, aspectRatio: '1 / 1', borderRadius: 16, background: b.earned ? b.c : '#fff', border: `1px solid ${A_TOKENS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <I s={20} c={b.earned ? '#fff' : A_TOKENS.inkSoft} />
            </div>
          );
        })}
      </div>

      <div style={{ flex: 1 }} />
      <A_TabBar active="stats" />
    </div>
  );
}

// ─── Tab bar ───────────────────────────────────────────────────────────────
function A_TabBar({ active }) {
  const items = [
    { id: 'home', i: 'home', l: 'Home' },
    { id: 'browse', i: 'grid', l: 'Browse' },
    { id: 'stats', i: 'bolt', l: 'Stats' },
    { id: 'me', i: 'user', l: 'Me' },
  ];
  return (
    <div style={{ padding: '8px 12px 14px', background: A_TOKENS.bg, borderTop: `1px solid ${A_TOKENS.border}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
        {items.map(it => {
          const I = Icon[it.i];
          const on = it.id === active;
          return (
            <div key={it.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: '6px 14px', borderRadius: 14, background: on ? '#fff' : 'transparent', boxShadow: on ? `0 1px 0 ${A_TOKENS.border}` : 'none' }}>
              <span style={{ color: on ? A_TOKENS.primaryDeep : A_TOKENS.inkSoft }}><I s={20} /></span>
              <span style={{ fontFamily: A_TOKENS.display, fontWeight: 800, fontSize: 10, color: on ? A_TOKENS.ink : A_TOKENS.inkSoft }}>{it.l}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

window.DirectionA = { Home: A_Home, Game: A_Game, Stats: A_Stats };
