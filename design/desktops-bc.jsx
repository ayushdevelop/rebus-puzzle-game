// Desktop layouts for Directions B and C — image-puzzle mechanic
// (look at image, type a word/phrase that answers it).

const ANSWERS_BC = { 3: 'FOG', 4: 'MOON', 6: 'MIRROR' };

// ─── Direction B desktop — Editorial ─────────────────────────────────────
function B_DesktopGame({ gridSize = 4 }) {
  const answer = ANSWERS_BC[gridSize] || 'MOON';
  const typed = answer.slice(0, 2);
  const ink = '#2c2620', inkSoft = '#857a6e', accent = '#d68b7a', border = '#e7ddcd', bg = '#f6f1ea';
  const display = '"Fraunces", serif', mono = '"JetBrains Mono", monospace';

  return (
    <div style={{ width: '100%', height: '100%', background: bg, fontFamily: '"Inter", sans-serif', color: ink, display: 'flex', flexDirection: 'column' }}>
      <div style={{ borderBottom: `1px solid ${border}`, padding: '20px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: display, fontStyle: 'italic', fontWeight: 600, fontSize: 22 }}>Solv.</div>
        <div style={{ display: 'flex', gap: 28, fontSize: 13 }}>
          {['Today','Archive','Stats','Account'].map((n, i) => (
            <div key={i} style={{ color: i === 0 ? ink : inkSoft, fontFamily: i === 0 ? display : '"Inter", sans-serif', fontStyle: i === 0 ? 'italic' : 'normal', fontWeight: i === 0 ? 600 : 500, position: 'relative', cursor: 'pointer' }}>
              {n}
              {i === 0 && <div style={{ position: 'absolute', bottom: -6, left: '50%', transform: 'translateX(-50%)', width: 4, height: 4, borderRadius: 999, background: accent }} />}
            </div>
          ))}
        </div>
        <div style={{ fontFamily: mono, fontSize: 10, color: inkSoft, letterSpacing: 1 }}>NO. 042 · APR 25</div>
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1.2fr' }}>
        {/* Left — image */}
        <div style={{ padding: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: `1px solid ${border}` }}>
          <div style={{ width: '100%', maxWidth: 460 }}>
            <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: 1.5, color: accent, textTransform: 'uppercase', marginBottom: 10 }}>The picture</div>
            <PuzzlePlaceholder label="puzzle.image" tone="blush" radius={4} style={{ width: '100%', aspectRatio: '4 / 3' }} />
            <div style={{ fontFamily: mono, fontSize: 10, color: inkSoft, marginTop: 10, letterSpacing: 0.5 }}>What word or phrase does this image represent?</div>
          </div>
        </div>

        {/* Right — answer + meta */}
        <div style={{ padding: '48px 56px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontFamily: display, fontWeight: 400, fontSize: 44, lineHeight: 1, letterSpacing: -1 }}>
            Type the <span style={{ fontStyle: 'italic' }}>answer</span>.
          </div>
          <div style={{ color: inkSoft, fontSize: 14, marginTop: 16, lineHeight: 1.6, maxWidth: 380 }}>
            Look at the picture on the left. The answer is a {answer.length}-letter English word.
          </div>

          {/* Underline letter slots */}
          <div style={{ marginTop: 36, display: 'flex', gap: 14 }}>
            {answer.split('').map((ch, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 40 }}>
                <div style={{
                  fontFamily: display, fontStyle: 'italic', fontWeight: 500, fontSize: 40,
                  color: i < typed.length ? ink : 'transparent',
                  lineHeight: 1, height: 44,
                }}>{i < typed.length ? typed[i] : '·'}</div>
                <div style={{ width: 30, height: 1.5, background: ink, marginTop: 6 }} />
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 36 }}>
            <button style={{ background: ink, color: bg, border: 'none', borderRadius: 999, padding: '14px 36px', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>Submit answer</button>
            <button style={{ background: 'transparent', color: ink, border: `1px solid ${ink}`, borderRadius: 999, padding: '14px 24px', fontWeight: 600, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icon.bulb s={16} /> Reveal a letter <span style={{ fontFamily: mono, fontSize: 10, color: inkSoft }}>2/3</span>
            </button>
          </div>

          <div style={{ flex: 1 }} />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24, paddingTop: 24, borderTop: `1px solid ${border}` }}>
            {[
              { l: 'GUESSES', v: '2' },
              { l: 'TIME', v: '02:14' },
              { l: 'STREAK', v: '7' },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: 1, color: inkSoft }}>{s.l}</div>
                <div style={{ fontFamily: display, fontSize: 28, fontWeight: 500, marginTop: 4 }}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Direction C desktop — Playful Mint ──────────────────────────────────
function C_DesktopGame({ gridSize = 4 }) {
  const answer = ANSWERS_BC[gridSize] || 'MOON';
  const typed = answer.slice(0, 2);
  const ink = '#1f2a26', inkSoft = '#5e6f6a', primary = '#7cc6a6', pink = '#f6a8c1', yellow = '#ffd76b', border = '#dde8e2', bg = '#eef6f1';
  const display = '"Nunito", sans-serif';

  return (
    <div style={{ width: '100%', height: '100%', background: bg, fontFamily: '"Inter", sans-serif', color: ink, display: 'flex', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: pink, opacity: 0.25 }} />
      <div style={{ position: 'absolute', bottom: -40, left: 220, width: 140, height: 140, borderRadius: '50%', background: yellow, opacity: 0.3 }} />

      {/* Sidebar */}
      <div style={{ width: 80, background: ink, padding: '24px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, position: 'relative', zIndex: 2 }}>
        <div style={{ width: 44, height: 44, borderRadius: 14, background: primary, color: ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: display, fontWeight: 900, fontSize: 20, marginBottom: 12 }}>◆</div>
        {[
          { i: 'home', on: false }, { i: 'grid', on: false }, { i: 'bolt', on: true }, { i: 'trophy', on: false }, { i: 'user', on: false },
        ].map((nav, i) => {
          const I = Icon[nav.i];
          return (
            <div key={i} style={{ width: 48, height: 48, borderRadius: 14, background: nav.on ? primary : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <I s={20} c={nav.on ? ink : 'rgba(255,255,255,0.65)'} />
            </div>
          );
        })}
      </div>

      <div style={{ flex: 1, padding: 40, display: 'flex', gap: 32, alignItems: 'flex-start', position: 'relative', zIndex: 2 }}>
        {/* Center — image + letter tiles */}
        <div style={{ flex: 1, maxWidth: 600 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: ink, color: '#fff', borderRadius: 999, padding: '6px 12px', fontFamily: display, fontWeight: 800, fontSize: 11 }}>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: primary }} />
              02:14
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: pink, color: '#fff', borderRadius: 999, padding: '6px 12px', fontFamily: display, fontWeight: 800, fontSize: 11, transform: 'rotate(-3deg)', boxShadow: '0 4px 0 rgba(0,0,0,0.08)' }}>
              {answer.length} LETTERS
            </div>
          </div>

          <div style={{ fontFamily: display, fontWeight: 900, fontSize: 36, lineHeight: 1.05, marginTop: 12 }}>What's the word?</div>
          <div style={{ color: inkSoft, fontSize: 14, marginTop: 4 }}>Look at the picture and type your guess.</div>

          <div style={{ marginTop: 22, padding: 14, background: '#fff', borderRadius: 24, border: `2px solid ${ink}`, boxShadow: `0 6px 0 ${ink}` }}>
            <PuzzlePlaceholder label="puzzle.image" tone="mint" radius={14} style={{ width: '100%', aspectRatio: '4 / 3' }} />
          </div>

          {/* Real-looking text input — labeled, obvious, with a submit affordance */}
          <div style={{ marginTop: 22 }}>
            <label style={{ display: 'block', fontFamily: display, fontWeight: 800, fontSize: 12, color: inkSoft, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>
              Your answer
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'stretch',
              background: '#fff',
              border: `2px solid ${ink}`,
              borderRadius: 16,
              boxShadow: `0 4px 0 ${ink}`,
              overflow: 'hidden',
              outline: `3px solid ${primary}55`,
              outlineOffset: 2,
            }}>
              <div style={{
                flex: 1,
                padding: '0 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                fontFamily: display,
                fontWeight: 900,
                fontSize: 26,
                color: ink,
                letterSpacing: 4,
                minHeight: 60,
              }}>
                <span>{typed}</span>
                <span style={{
                  width: 2, height: 28, background: ink, marginLeft: 2,
                  animation: 'c-blink 1s steps(2) infinite',
                }} />
                <span style={{ flex: 1 }} />
                <span style={{ fontFamily: display, fontWeight: 700, fontSize: 12, color: inkSoft, letterSpacing: 0 }}>
                  {typed.length} / {answer.length}
                </span>
              </div>
              <button style={{
                background: primary,
                color: ink,
                border: 'none',
                borderLeft: `2px solid ${ink}`,
                padding: '0 22px',
                fontFamily: display,
                fontWeight: 900,
                fontSize: 14,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}>
                Submit <span style={{ fontSize: 16 }}>↵</span>
              </button>
            </div>
            <style>{`@keyframes c-blink { 0%, 50% { opacity: 1; } 50.01%, 100% { opacity: 0; } }`}</style>
            <div style={{ marginTop: 8, fontSize: 12, color: inkSoft, fontFamily: display, fontWeight: 700 }}>
              Type the {answer.length}-letter word you see in the picture.
            </div>
          </div>
        </div>

        {/* Right — actions */}
        <div style={{ width: 260, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ background: ink, borderRadius: 22, padding: 18, color: '#fff', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: -20, bottom: -20, width: 100, height: 100, borderRadius: '50%', background: primary, opacity: 0.25 }} />
            <div style={{ position: 'relative', zIndex: 2 }}>
              <Icon.flame s={22} c={primary} />
              <div style={{ fontFamily: display, fontWeight: 900, fontSize: 28, marginTop: 6 }}>7 days</div>
              <div style={{ fontSize: 11, opacity: 0.7 }}>streak — keep it up</div>
            </div>
          </div>

          <button style={{ background: yellow, border: `2px solid ${ink}`, borderRadius: 16, padding: '14px 16px', fontFamily: display, fontWeight: 800, fontSize: 14, color: ink, cursor: 'pointer', boxShadow: `0 4px 0 ${ink}`, display: 'flex', alignItems: 'center', gap: 10 }}>
            <Icon.bulb s={18} /> Reveal a letter
            <span style={{ marginLeft: 'auto', padding: '2px 9px', background: '#fff', borderRadius: 999, fontSize: 11 }}>2</span>
          </button>

          <div style={{ background: '#fff', borderRadius: 16, padding: 14, border: `1px solid ${border}`, marginTop: 6 }}>
            <div style={{ fontFamily: display, fontWeight: 800, fontSize: 11, color: inkSoft, textTransform: 'uppercase', letterSpacing: 0.5 }}>Past guesses</div>
            <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {['LIGHT', 'GLOW'].map((g, i) => (
                <div key={i} style={{ padding: '8px 10px', background: bg, borderRadius: 8, fontFamily: display, fontWeight: 800, fontSize: 13, letterSpacing: 1, display: 'flex', justifyContent: 'space-between' }}>
                  <span>{g}</span>
                  <span style={{ color: '#c75a5a', fontSize: 11 }}>✕</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

window.B_DesktopGame = B_DesktopGame;
window.C_DesktopGame = C_DesktopGame;
