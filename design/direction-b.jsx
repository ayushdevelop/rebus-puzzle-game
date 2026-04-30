// Direction B — "Editorial Pastel"
// More whitespace, serif display (Fraunces) for a calm, refined take.
// Single soft-blush accent. Less chunky than A — small radii, hairline
// borders, type does the heavy lifting.

const B_TOKENS = {
  bg: '#f6f1ea',
  surface: '#fffdfa',
  ink: '#2c2620',
  inkSoft: '#857a6e',
  inkFaint: '#bfb4a5',
  border: '#e7ddcd',
  accent: '#d68b7a',     // muted blush/clay
  accentSoft: '#f3d9d1',
  mint: '#b6cdb8',
  display: '"Fraunces", "Times New Roman", serif',
  ui: '"Inter", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};

function B_Btn({ children, primary, full, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: full ? '100%' : 'auto',
      background: primary ? B_TOKENS.ink : 'transparent',
      color: primary ? B_TOKENS.bg : B_TOKENS.ink,
      border: primary ? 'none' : `1px solid ${B_TOKENS.ink}`,
      borderRadius: 999,
      padding: '12px 20px',
      fontFamily: B_TOKENS.ui,
      fontWeight: 600,
      fontSize: 13,
      letterSpacing: 0.2,
      cursor: 'pointer',
    }}>{children}</button>
  );
}

// ─── Screen 1: Home ────────────────────────────────────────────────────────
function B_Home({ gridSize = 4 }) {
  return (
    <div style={{ height: '100%', background: B_TOKENS.bg, fontFamily: B_TOKENS.ui, color: B_TOKENS.ink, display: 'flex', flexDirection: 'column' }}>
      <StatusBar color={B_TOKENS.ink} />
      <div style={{ padding: '10px 24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: B_TOKENS.display, fontWeight: 600, fontSize: 19, fontStyle: 'italic' }}>Solv.</div>
        <div style={{ fontFamily: B_TOKENS.mono, fontSize: 10, color: B_TOKENS.inkSoft, letterSpacing: 0.5 }}>NO. 042</div>
      </div>

      <div style={{ padding: '28px 24px 0' }}>
        <div style={{ fontFamily: B_TOKENS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: B_TOKENS.accent, marginBottom: 10 }}>Saturday — Apr 25</div>
        <div style={{ fontFamily: B_TOKENS.display, fontWeight: 400, fontSize: 32, lineHeight: 1.1, letterSpacing: -0.5 }}>
          The <span style={{ fontStyle: 'italic' }}>hidden</span><br/>window.
        </div>
        <div style={{ color: B_TOKENS.inkSoft, fontSize: 13, marginTop: 14, lineHeight: 1.5, maxWidth: 250 }}>
          A daily image riddle. Look, think, type the answer. Take your time.
        </div>
      </div>

      <div style={{ padding: '20px 24px 0' }}>
        <PuzzlePlaceholder label="daily.image" tone="blush" radius={4} style={{ width: '100%', height: 180 }} />
      </div>

      <div style={{ padding: '18px 24px 0', display: 'flex', gap: 10 }}>
        <B_Btn primary>Begin →</B_Btn>
        <B_Btn>Preview</B_Btn>
      </div>

      {/* Archive list */}
      <div style={{ padding: '28px 24px 0', borderTop: `1px solid ${B_TOKENS.border}`, marginTop: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: 18 }}>
          <div style={{ fontFamily: B_TOKENS.display, fontWeight: 500, fontSize: 16 }}>Archive</div>
          <div style={{ fontFamily: B_TOKENS.mono, fontSize: 10, color: B_TOKENS.inkSoft }}>SEE ALL</div>
        </div>
        {[
          { d: 'Apr 24', t: 'Mirror in the kitchen', s: 'Solved · 2:08' },
          { d: 'Apr 23', t: 'Out of frame', s: 'Solved · 1:42' },
          { d: 'Apr 22', t: 'A second moon', s: 'Solved · 3:15' },
        ].map((row, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: i === 2 ? 'none' : `1px solid ${B_TOKENS.border}` }}>
            <PuzzlePlaceholder label="" tone={['cream','sky','mint'][i]} radius={4} style={{ width: 38, height: 38, flex: 'none' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: B_TOKENS.display, fontSize: 15, fontWeight: 500 }}>{row.t}</div>
              <div style={{ fontFamily: B_TOKENS.mono, fontSize: 10, color: B_TOKENS.inkSoft, marginTop: 2 }}>{row.d.toUpperCase()} · {row.s.toUpperCase()}</div>
            </div>
            <span style={{ color: B_TOKENS.inkFaint }}><Icon.arrow s={14} /></span>
          </div>
        ))}
      </div>
      <div style={{ flex: 1 }} />
      <B_TabBar active="home" />
    </div>
  );
}

// ─── Screen 2: Active puzzle ───────────────────────────────────────────────
function B_Game({ gridSize = 4 }) {
  // Look at image, type a word/phrase. Editorial take: thin underline slots,
  // serif italic for the user's typed answer.
  const ANSWERS = { 3: 'FOG', 4: 'MOON', 6: 'MIRROR' };
  const answer = ANSWERS[gridSize] || 'MOON';
  const typed = answer.slice(0, 2); // mock: user has typed first 2 letters
  return (
    <div style={{ height: '100%', background: B_TOKENS.bg, fontFamily: B_TOKENS.ui, color: B_TOKENS.ink, display: 'flex', flexDirection: 'column' }}>
      <StatusBar color={B_TOKENS.ink} />
      <div style={{ padding: '8px 22px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ color: B_TOKENS.ink, cursor: 'pointer' }}><Icon.back s={20} /></span>
        <div style={{ fontFamily: B_TOKENS.mono, fontSize: 11, letterSpacing: 1, color: B_TOKENS.inkSoft }}>NO. 042 · 02:14</div>
        <span style={{ color: B_TOKENS.ink, cursor: 'pointer' }}><Icon.pause s={18} /></span>
      </div>

      <div style={{ padding: '18px 24px 0' }}>
        <div style={{ fontFamily: B_TOKENS.mono, fontSize: 10, letterSpacing: 1.5, color: B_TOKENS.accent, textTransform: 'uppercase', marginBottom: 6 }}>What does this say?</div>
        <PuzzlePlaceholder label="puzzle.image" tone="blush" radius={4} style={{ width: '100%', aspectRatio: '4 / 3' }} />
      </div>

      {/* Answer — thin underlines, serif italic letters */}
      <div style={{ padding: '28px 24px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
          {answer.split('').map((ch, i) => (
            <div key={i} style={{ width: 30, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{
                fontFamily: B_TOKENS.display, fontStyle: 'italic', fontWeight: 500, fontSize: 26,
                color: i < typed.length ? B_TOKENS.ink : 'transparent',
                lineHeight: 1, height: 30,
              }}>{i < typed.length ? typed[i] : '·'}</div>
              <div style={{ width: 22, height: 1.5, background: B_TOKENS.ink, marginTop: 4 }} />
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', fontFamily: B_TOKENS.mono, fontSize: 10, color: B_TOKENS.inkSoft, marginTop: 14, letterSpacing: 1 }}>{answer.length} LETTERS</div>
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ padding: '0 24px 14px', display: 'flex', gap: 10 }}>
        <button style={{ flex: 1, background: 'transparent', border: `1px solid ${B_TOKENS.ink}`, borderRadius: 999, padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: B_TOKENS.ui, fontWeight: 600, fontSize: 13, color: B_TOKENS.ink, cursor: 'pointer' }}>
          <Icon.bulb s={16} /> Reveal letter
          <span style={{ fontFamily: B_TOKENS.mono, fontSize: 10, color: B_TOKENS.inkSoft, marginLeft: 4 }}>2/3</span>
        </button>
        <button style={{ background: B_TOKENS.ink, color: B_TOKENS.bg, border: 'none', borderRadius: 999, padding: '0 24px', fontFamily: B_TOKENS.ui, fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
          Submit
        </button>
      </div>
    </div>
  );
}

// ─── Screen 3: Stats ───────────────────────────────────────────────────────
function B_Stats() {
  const days = ['M','T','W','T','F','S','S'];
  const heights = [40, 65, 30, 80, 55, 95, 70];
  return (
    <div style={{ height: '100%', background: B_TOKENS.bg, fontFamily: B_TOKENS.ui, color: B_TOKENS.ink, display: 'flex', flexDirection: 'column' }}>
      <StatusBar color={B_TOKENS.ink} />
      <div style={{ padding: '10px 24px 0', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: B_TOKENS.display, fontStyle: 'italic', fontSize: 19, fontWeight: 600 }}>Solv.</div>
        <div style={{ fontFamily: B_TOKENS.mono, fontSize: 10, color: B_TOKENS.inkSoft, letterSpacing: 1 }}>STATISTICS</div>
      </div>

      <div style={{ padding: '28px 24px 0' }}>
        <div style={{ fontFamily: B_TOKENS.mono, fontSize: 10, letterSpacing: 1.5, color: B_TOKENS.accent, textTransform: 'uppercase', marginBottom: 6 }}>Current streak</div>
        <div style={{ fontFamily: B_TOKENS.display, fontWeight: 400, fontSize: 64, lineHeight: 1, letterSpacing: -2 }}>
          7<span style={{ fontStyle: 'italic', fontSize: 24, color: B_TOKENS.inkSoft, marginLeft: 8 }}>days</span>
        </div>
        <div style={{ color: B_TOKENS.inkSoft, fontSize: 13, marginTop: 8 }}>Longest run yet. Don't break it.</div>
      </div>

      {/* Inline stat list */}
      <div style={{ padding: '24px 24px 0', borderTop: `1px solid ${B_TOKENS.border}`, marginTop: 28 }}>
        {[
          { l: 'Puzzles solved', v: '42' },
          { l: 'Average time', v: '2:14' },
          { l: 'Solved without hint', v: '88%' },
          { l: 'Best streak', v: '11 days' },
        ].map((row, i, arr) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '14px 0', borderBottom: i === arr.length - 1 ? 'none' : `1px solid ${B_TOKENS.border}` }}>
            <div style={{ fontSize: 13, color: B_TOKENS.ink }}>{row.l}</div>
            <div style={{ fontFamily: B_TOKENS.display, fontSize: 22, fontWeight: 500 }}>{row.v}</div>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <div style={{ padding: '20px 24px 0' }}>
        <div style={{ fontFamily: B_TOKENS.mono, fontSize: 10, letterSpacing: 1, color: B_TOKENS.inkSoft, textTransform: 'uppercase', marginBottom: 12 }}>This week — minutes</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 90 }}>
          {heights.map((h, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{ width: '100%', height: `${h}%`, background: i === 5 ? B_TOKENS.accent : B_TOKENS.accentSoft, transition: 'height .3s' }} />
              <div style={{ fontSize: 10, fontFamily: B_TOKENS.mono, color: B_TOKENS.inkSoft }}>{days[i]}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1 }} />
      <B_TabBar active="stats" />
    </div>
  );
}

// ─── Tab bar ──────────────────────────────────────────────────────────────
function B_TabBar({ active }) {
  const items = [
    { id: 'home', l: 'Today' },
    { id: 'archive', l: 'Archive' },
    { id: 'stats', l: 'Stats' },
    { id: 'me', l: 'Me' },
  ];
  return (
    <div style={{ borderTop: `1px solid ${B_TOKENS.border}`, padding: '12px 24px 18px', display: 'flex', justifyContent: 'space-between' }}>
      {items.map(it => {
        const on = it.id === active;
        return (
          <div key={it.id} style={{ fontFamily: on ? B_TOKENS.display : B_TOKENS.ui, fontStyle: on ? 'italic' : 'normal', fontWeight: on ? 600 : 500, fontSize: 13, color: on ? B_TOKENS.ink : B_TOKENS.inkSoft, position: 'relative' }}>
            {it.l}
            {on && <div style={{ position: 'absolute', bottom: -4, left: '50%', transform: 'translateX(-50%)', width: 4, height: 4, borderRadius: 999, background: B_TOKENS.accent }} />}
          </div>
        );
      })}
    </div>
  );
}

window.DirectionB = { Home: B_Home, Game: B_Game, Stats: B_Stats };
