// Direction C — "Playful Mint"
// Bolder mint+lavender accents, sticker/badge feel, slightly more energetic.
// Geometric shapes layered behind cards, drop-shadow stickers on hero,
// chunky tab bar with an active "blob" indicator.

const C_TOKENS = {
  bg: '#eef6f1',
  surface: '#ffffff',
  ink: '#1f2a26',
  inkSoft: '#5e6f6a',
  border: '#dde8e2',
  primary: '#7cc6a6',     // mint
  primaryDeep: '#4ea784',
  pink: '#f6a8c1',
  yellow: '#ffd76b',
  blue: '#9bc0ec',
  display: '"Nunito", system-ui, sans-serif',
  ui: '"Inter", system-ui, sans-serif',
};

function C_Sticker({ color, children, rotate = 0, style = {} }) {
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      background: color,
      color: '#fff',
      borderRadius: 999,
      padding: '6px 12px',
      fontFamily: C_TOKENS.display,
      fontWeight: 800,
      fontSize: 12,
      transform: `rotate(${rotate}deg)`,
      boxShadow: '0 4px 0 rgba(0,0,0,0.08)',
      ...style,
    }}>{children}</div>
  );
}

// ─── Screen 1: Home ────────────────────────────────────────────────────────
function C_Home({ gridSize = 4 }) {
  return (
    <div style={{ height: '100%', background: C_TOKENS.bg, fontFamily: C_TOKENS.ui, color: C_TOKENS.ink, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative shapes */}
      <div style={{ position: 'absolute', top: -40, right: -30, width: 160, height: 160, borderRadius: '50%', background: C_TOKENS.pink, opacity: 0.35 }} />
      <div style={{ position: 'absolute', top: 120, left: -50, width: 100, height: 100, borderRadius: '50%', background: C_TOKENS.yellow, opacity: 0.4 }} />

      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <StatusBar color={C_TOKENS.ink} />

        <div style={{ padding: '8px 22px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div style={{ width: 38, height: 38, borderRadius: 14, background: C_TOKENS.ink, color: C_TOKENS.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: C_TOKENS.display, fontWeight: 900, fontSize: 18 }}>◆</div>
            <div style={{ fontFamily: C_TOKENS.display, fontWeight: 900, fontSize: 18 }}>Knot</div>
          </div>
          <div style={{ width: 38, height: 38, borderRadius: 14, background: '#fff', border: `1px solid ${C_TOKENS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon.user s={18} />
          </div>
        </div>

        <div style={{ padding: '20px 22px 0' }}>
          <div style={{ fontFamily: C_TOKENS.display, fontWeight: 900, fontSize: 28, lineHeight: 1.05 }}>
            Untangle<br/>your brain.
          </div>
          <div style={{ color: C_TOKENS.inkSoft, fontSize: 13, marginTop: 6 }}>One puzzle a day. No timers, no pressure.</div>
        </div>

        {/* Hero card with stickers */}
        <div style={{ margin: '20px 22px 0', position: 'relative' }}>
          <div style={{ background: C_TOKENS.ink, borderRadius: 28, padding: 14, boxShadow: '0 10px 0 rgba(31,42,38,0.12)' }}>
            <div style={{ position: 'relative' }}>
              <PuzzlePlaceholder label="today.image" tone="mint" radius={18} style={{ width: '100%', height: 150 }} />
              <C_Sticker color={C_TOKENS.pink} rotate={-8} style={{ position: 'absolute', top: -10, left: -8 }}>NEW</C_Sticker>
              <C_Sticker color={C_TOKENS.yellow} rotate={6} style={{ position: 'absolute', bottom: -10, right: -8, color: C_TOKENS.ink }}>{({3:'FOG',4:'MOON',6:'MIRROR'})[gridSize]?.length || 4} LTR</C_Sticker>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, padding: '0 4px' }}>
              <div>
                <div style={{ fontFamily: C_TOKENS.display, fontWeight: 800, fontSize: 15, color: '#fff' }}>The Hidden Window</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 11, marginTop: 2 }}>Today's brain teaser</div>
              </div>
              <button style={{ background: C_TOKENS.primary, border: 'none', borderRadius: 999, padding: '10px 18px', fontFamily: C_TOKENS.display, fontWeight: 800, fontSize: 13, color: C_TOKENS.ink, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                Play <Icon.arrow s={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Quick stats row */}
        <div style={{ padding: '20px 22px 0', display: 'flex', gap: 8 }}>
          {[
            { c: C_TOKENS.primary, ic: 'flame', v: '7', l: 'streak' },
            { c: C_TOKENS.pink, ic: 'check', v: '42', l: 'solved' },
            { c: C_TOKENS.yellow, ic: 'trophy', v: '3', l: 'badges' },
          ].map((s, i) => {
            const I = Icon[s.ic];
            return (
              <div key={i} style={{ flex: 1, background: '#fff', borderRadius: 18, padding: 12, border: `1px solid ${C_TOKENS.border}`, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
                <div style={{ width: 28, height: 28, borderRadius: 10, background: s.c, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                  <I s={14} />
                </div>
                <div>
                  <div style={{ fontFamily: C_TOKENS.display, fontWeight: 900, fontSize: 18, lineHeight: 1 }}>{s.v}</div>
                  <div style={{ color: C_TOKENS.inkSoft, fontSize: 10, marginTop: 2 }}>{s.l}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ flex: 1 }} />
        <C_TabBar active="home" />
      </div>
    </div>
  );
}

// ─── Screen 2: Active puzzle ───────────────────────────────────────────────
function C_Game({ gridSize = 4 }) {
  // Look at image, type a word/phrase. Sticker style: chunky letter tiles
  // with hard 2-tone shadow.
  const ANSWERS = { 3: 'FOG', 4: 'MOON', 6: 'MIRROR' };
  const answer = ANSWERS[gridSize] || 'MOON';
  const typed = answer.slice(0, 2);
  return (
    <div style={{ height: '100%', background: C_TOKENS.bg, fontFamily: C_TOKENS.ui, color: C_TOKENS.ink, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: '50%', background: C_TOKENS.yellow, opacity: 0.25 }} />

      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <StatusBar color={C_TOKENS.ink} />
        <div style={{ padding: '6px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button style={{ width: 40, height: 40, borderRadius: 14, background: '#fff', border: `1px solid ${C_TOKENS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <Icon.back s={18} />
          </button>
          <div style={{ background: C_TOKENS.ink, color: '#fff', borderRadius: 999, padding: '7px 14px', fontFamily: C_TOKENS.display, fontWeight: 800, fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: C_TOKENS.primary }} />
            02:14
          </div>
          <button style={{ width: 40, height: 40, borderRadius: 14, background: '#fff', border: `1px solid ${C_TOKENS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <Icon.pause s={16} />
          </button>
        </div>

        <div style={{ padding: '14px 22px 0' }}>
          <div style={{ fontFamily: C_TOKENS.display, fontWeight: 900, fontSize: 18 }}>What's the word?</div>
          <div style={{ fontFamily: C_TOKENS.display, fontWeight: 700, fontSize: 12, color: C_TOKENS.inkSoft, marginTop: 2 }}>Look at the picture and type your guess.</div>
        </div>

        {/* Hero image */}
        <div style={{ padding: '14px 22px 0' }}>
          <div style={{ background: '#fff', borderRadius: 22, border: `2px solid ${C_TOKENS.ink}`, padding: 8, boxShadow: `0 6px 0 ${C_TOKENS.ink}` }}>
            <PuzzlePlaceholder label="puzzle.image" tone="mint" radius={14} style={{ width: '100%', aspectRatio: '4 / 3' }} />
          </div>
        </div>

        {/* Letter tiles */}
        <div style={{ padding: '20px 22px 0', display: 'flex', justifyContent: 'center', gap: 6, flexWrap: 'wrap' }}>
          {answer.split('').map((ch, i) => {
            const filled = i < typed.length;
            return (
              <div key={i} style={{
                width: 36, height: 44,
                background: filled ? C_TOKENS.primary : '#fff',
                color: C_TOKENS.ink,
                border: `2px solid ${C_TOKENS.ink}`,
                borderRadius: 10,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: C_TOKENS.display, fontWeight: 900, fontSize: 18,
                boxShadow: `0 3px 0 ${C_TOKENS.ink}`,
              }}>{filled ? typed[i] : ''}</div>
            );
          })}
        </div>

        <div style={{ flex: 1 }} />

        <div style={{ padding: '0 22px 16px', display: 'flex', gap: 10 }}>
          <button style={{ flex: 1, background: C_TOKENS.yellow, border: `2px solid ${C_TOKENS.ink}`, borderRadius: 16, padding: '12px 14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: C_TOKENS.display, fontWeight: 800, fontSize: 13, color: C_TOKENS.ink, cursor: 'pointer', boxShadow: `0 4px 0 ${C_TOKENS.ink}` }}>
            <Icon.bulb s={16} /> Reveal letter
            <span style={{ marginLeft: 4, padding: '1px 8px', background: '#fff', borderRadius: 999, fontSize: 11 }}>2</span>
          </button>
          <button style={{ background: C_TOKENS.primary, color: C_TOKENS.ink, border: `2px solid ${C_TOKENS.ink}`, borderRadius: 16, padding: '0 22px', fontFamily: C_TOKENS.display, fontWeight: 900, fontSize: 13, cursor: 'pointer', boxShadow: `0 4px 0 ${C_TOKENS.ink}` }}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Screen 3: Stats ───────────────────────────────────────────────────────
function C_Stats() {
  const days = ['M','T','W','T','F','S','S'];
  const heights = [40, 65, 30, 80, 55, 95, 70];
  return (
    <div style={{ height: '100%', background: C_TOKENS.bg, fontFamily: C_TOKENS.ui, color: C_TOKENS.ink, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 80, right: -40, width: 130, height: 130, borderRadius: '50%', background: C_TOKENS.pink, opacity: 0.3 }} />
      <div style={{ position: 'absolute', top: 220, left: -30, width: 80, height: 80, borderRadius: '50%', background: C_TOKENS.blue, opacity: 0.35 }} />

      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <StatusBar color={C_TOKENS.ink} />
        <div style={{ padding: '10px 22px 0' }}>
          <div style={{ fontFamily: C_TOKENS.display, fontWeight: 900, fontSize: 24 }}>Stats</div>
          <div style={{ color: C_TOKENS.inkSoft, fontSize: 12, marginTop: 2 }}>Look how far you've come.</div>
        </div>

        {/* Streak hero card */}
        <div style={{ margin: '16px 22px 0', background: C_TOKENS.ink, borderRadius: 24, padding: 18, color: '#fff', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: -16, bottom: -16, width: 110, height: 110, borderRadius: '50%', background: C_TOKENS.primary, opacity: 0.25 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, position: 'relative', zIndex: 2 }}>
            <div style={{ width: 56, height: 56, borderRadius: 18, background: C_TOKENS.primary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon.flame s={28} c={C_TOKENS.ink} />
            </div>
            <div>
              <div style={{ fontFamily: C_TOKENS.display, fontWeight: 900, fontSize: 32, lineHeight: 1 }}>7 days</div>
              <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>longest yet 🎉</div>
            </div>
          </div>
        </div>

        {/* Stat tiles */}
        <div style={{ padding: '14px 22px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            { v: '42', l: 'Solved', c: C_TOKENS.primary },
            { v: '2:14', l: 'Avg time', c: C_TOKENS.pink },
            { v: '88%', l: 'No-hint', c: C_TOKENS.yellow },
            { v: '11', l: 'Best streak', c: C_TOKENS.blue },
          ].map((s, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 18, padding: 14, border: `1px solid ${C_TOKENS.border}`, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 32, height: 32, borderRadius: 10, background: s.c }} />
              <div>
                <div style={{ fontFamily: C_TOKENS.display, fontWeight: 900, fontSize: 18, lineHeight: 1 }}>{s.v}</div>
                <div style={{ color: C_TOKENS.inkSoft, fontSize: 10, marginTop: 2 }}>{s.l}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Weekly chart */}
        <div style={{ margin: '16px 22px 0', background: '#fff', borderRadius: 22, border: `1px solid ${C_TOKENS.border}`, padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div style={{ fontFamily: C_TOKENS.display, fontWeight: 800, fontSize: 13 }}>This week</div>
            <C_Sticker color={C_TOKENS.primary}>+24%</C_Sticker>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 90 }}>
            {heights.map((h, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{ width: '100%', height: `${h}%`, background: i === 5 ? C_TOKENS.primary : C_TOKENS.border, borderRadius: 6 }} />
                <div style={{ fontSize: 10, color: C_TOKENS.inkSoft, fontFamily: C_TOKENS.display, fontWeight: 800 }}>{days[i]}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: 1 }} />
        <C_TabBar active="stats" />
      </div>
    </div>
  );
}

// ─── Tab bar with active blob ──────────────────────────────────────────────
function C_TabBar({ active }) {
  const items = [
    { id: 'home', i: 'home', l: 'Home' },
    { id: 'browse', i: 'grid', l: 'Browse' },
    { id: 'stats', i: 'bolt', l: 'Stats' },
    { id: 'me', i: 'user', l: 'Me' },
  ];
  return (
    <div style={{ margin: '0 14px 14px', background: C_TOKENS.ink, borderRadius: 22, padding: 6, display: 'flex', justifyContent: 'space-between' }}>
      {items.map(it => {
        const I = Icon[it.i];
        const on = it.id === active;
        return (
          <div key={it.id} style={{ flex: 1, padding: '10px 6px', borderRadius: 16, background: on ? C_TOKENS.primary : 'transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, transition: 'background .2s' }}>
            <I s={18} c={on ? C_TOKENS.ink : 'rgba(255,255,255,0.7)'} />
            <span style={{ fontFamily: C_TOKENS.display, fontWeight: 800, fontSize: 10, color: on ? C_TOKENS.ink : 'rgba(255,255,255,0.7)' }}>{it.l}</span>
          </div>
        );
      })}
    </div>
  );
}

window.DirectionC = { Home: C_Home, Game: C_Game, Stats: C_Stats };
