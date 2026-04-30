// Top-level app — composes the three directions onto the design canvas.
// Each direction shows three screens (Home / Game / Stats) inside a phone
// frame, plus a desktop variant of the gameplay screen to demonstrate the
// "responsive" requirement. Tweaks panel exposes one knob: the puzzle grid
// size (3, 4, or 6).

const { DesignCanvas, DCSection, DCArtboard } = window;

const PHONE_W = 320;
const PHONE_H = 680;

function PhoneArtboard({ children }) {
  return (
    <div style={{ padding: 24, background: '#f0eee9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <PhoneFrame width={PHONE_W} height={PHONE_H}>{children}</PhoneFrame>
    </div>
  );
}

// Desktop / browser-ish frame for the responsive demo
function DesktopFrame({ children, w = 1080, h = 680 }) {
  return (
    <div style={{ width: w, height: h, background: '#fff', borderRadius: 14, border: '1px solid #d8d3c8', overflow: 'hidden', boxShadow: '0 24px 60px -20px rgba(40,30,20,0.18)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 36, background: '#efeae0', borderBottom: '1px solid #d8d3c8', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 6 }}>
        <span style={{ width: 11, height: 11, borderRadius: 999, background: '#f0a8a8' }} />
        <span style={{ width: 11, height: 11, borderRadius: 999, background: '#f4d28a' }} />
        <span style={{ width: 11, height: 11, borderRadius: 999, background: '#a8d8b3' }} />
        <div style={{ flex: 1, textAlign: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: 11, color: '#7a6f64' }}>puzzly.app / play</div>
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>{children}</div>
    </div>
  );
}

// Desktop layout for direction A — shows that the design is responsive.
function A_DesktopGame({ gridSize = 4 }) {
  const ANSWERS = { 3: 'FOG', 4: 'MOON', 6: 'MIRROR' };
  const answer = ANSWERS[gridSize] || 'MOON';
  const typed = answer.slice(0, 2);
  return (
    <div style={{ width: '100%', height: '100%', background: '#fbf6ee', fontFamily: '"Inter", system-ui, sans-serif', color: '#2a2520', display: 'flex' }}>
      {/* Sidebar */}
      <div style={{ width: 220, borderRight: '1px solid #efe6d6', padding: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: '#f6a17a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: '"Nunito", sans-serif', fontWeight: 900, boxShadow: '0 3px 0 #e88858' }}>P</div>
          <div style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 800, fontSize: 16 }}>Puzzly</div>
        </div>
        {[
          { l: 'Home', i: 'home', on: false },
          { l: 'Browse', i: 'grid', on: false },
          { l: 'Today', i: 'bolt', on: true },
          { l: 'Stats', i: 'trophy', on: false },
          { l: 'Profile', i: 'user', on: false },
        ].map((nav, i) => {
          const I = Icon[nav.i];
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 12, background: nav.on ? '#fff' : 'transparent', border: nav.on ? '1px solid #efe6d6' : '1px solid transparent', cursor: 'pointer' }}>
              <span style={{ color: nav.on ? '#e88858' : '#7a6f64' }}><I s={18} /></span>
              <span style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 700, fontSize: 13, color: nav.on ? '#2a2520' : '#7a6f64' }}>{nav.l}</span>
            </div>
          );
        })}
        <div style={{ flex: 1 }} />
        <div style={{ background: '#f6a17a', borderRadius: 16, padding: 14, color: '#fff', boxShadow: '0 4px 0 #e88858' }}>
          <Icon.flame s={20} c="#fff" />
          <div style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 900, fontSize: 22, marginTop: 6 }}>7 days</div>
          <div style={{ fontSize: 11, opacity: 0.9 }}>Streak</div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: 32, display: 'flex', gap: 32, alignItems: 'flex-start' }}>
        <div style={{ flex: 1, maxWidth: 460 }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 11, color: '#e88858', letterSpacing: 1, textTransform: 'uppercase' }}>Apr 25 · Puzzle 042</div>
          <div style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 900, fontSize: 28, marginTop: 6 }}>What does this picture say?</div>
          <div style={{ color: '#7a6f64', fontSize: 13, marginTop: 4 }}>Look at the image and type your answer · {answer.length} letters</div>

          <div style={{ marginTop: 20, padding: 14, background: '#fff', borderRadius: 22, border: '1px solid #efe6d6', boxShadow: '0 8px 24px -16px rgba(40,30,20,0.2)', width: 460 }}>
            <PuzzlePlaceholder label="puzzle.image" tone="peach" radius={14} style={{ width: '100%', aspectRatio: '4 / 3' }} />
          </div>

          {/* Letter slots */}
          <div style={{ marginTop: 22, display: 'flex', gap: 8 }}>
            {answer.split('').map((ch, i) => {
              const filled = i < typed.length;
              return (
                <div key={i} style={{
                  width: 46, height: 56,
                  background: filled ? '#f6a17a' : '#fff',
                  color: filled ? '#fff' : '#2a2520',
                  border: `1.5px solid ${filled ? '#e88858' : '#efe6d6'}`,
                  borderRadius: 12,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: '"Nunito", sans-serif', fontWeight: 900, fontSize: 22,
                  boxShadow: filled ? '0 3px 0 #e88858' : 'none',
                }}>{filled ? typed[i] : ''}</div>
              );
            })}
          </div>
        </div>

        <div style={{ width: 240, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <button style={{ background: '#f6a17a', color: '#fff', border: 'none', borderRadius: 16, padding: '14px 16px', fontFamily: '"Nunito", sans-serif', fontWeight: 900, fontSize: 14, cursor: 'pointer', boxShadow: '0 4px 0 #e88858' }}>
            Submit answer
          </button>
          <button style={{ background: '#fff', color: '#2a2520', border: '1px solid #efe6d6', borderRadius: 16, padding: '12px 16px', fontFamily: '"Nunito", sans-serif', fontWeight: 800, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Icon.bulb s={16} /> Reveal a letter <span style={{ marginLeft: 'auto', fontSize: 11, color: '#7a6f64' }}>2/3</span>
          </button>
          <div style={{ background: '#fff', borderRadius: 18, padding: 16, border: '1px solid #efe6d6' }}>
            <div style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 800, fontSize: 12, color: '#7a6f64', textTransform: 'uppercase', letterSpacing: 0.5 }}>Time</div>
            <div style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 900, fontSize: 28 }}>02:14</div>
          </div>
          <div style={{ background: '#fff', borderRadius: 18, padding: 14, border: '1px solid #efe6d6' }}>
            <div style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 800, fontSize: 12, color: '#7a6f64', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>Past guesses</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {['LIGHT', 'GLOW'].map((g, i) => (
                <div key={i} style={{ padding: '7px 10px', background: '#fbf6ee', borderRadius: 8, fontFamily: '"Nunito", sans-serif', fontWeight: 800, fontSize: 12, letterSpacing: 1, display: 'flex', justifyContent: 'space-between' }}>
                  <span>{g}</span><span style={{ color: '#c75a5a' }}>✕</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Tweaks (grid size only) ──────────────────────────────────────────────
const DEFAULTS = /*EDITMODE-BEGIN*/{
  "gridSize": 4
}/*EDITMODE-END*/;

function useTweaks(initial) {
  const [state, setState] = React.useState(initial);
  React.useEffect(() => {
    const onMsg = (e) => {
      if (!e.data) return;
      if (e.data.type === '__activate_edit_mode') setShow(true);
      if (e.data.type === '__deactivate_edit_mode') setShow(false);
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    // Register listener BEFORE announcing.
    const t = setTimeout(() => {
      window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    }, 0);
    return () => clearTimeout(t);
  }, []);
  const update = (patch) => {
    setState(s => ({ ...s, ...patch }));
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: patch }, '*');
  };
  return [state, update, show, setShow];
}

function TweaksFloating({ state, update, show, onClose }) {
  if (!show) return null;
  const sizes = [3, 4, 6];
  return (
    <div style={{
      position: 'fixed', bottom: 20, right: 20, zIndex: 1000,
      background: '#fff', borderRadius: 16, border: '1px solid #d8d3c8',
      padding: 16, width: 240,
      fontFamily: '"Inter", system-ui, sans-serif',
      boxShadow: '0 12px 40px -10px rgba(40,30,20,0.25)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 800, fontSize: 14 }}>Tweaks</div>
        <button onClick={onClose} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#7a6f64', fontSize: 16 }}>×</button>
      </div>
      <div style={{ fontSize: 11, color: '#7a6f64', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 8 }}>Answer length (3 / 4 / 6 letters)</div>
      <div style={{ display: 'flex', gap: 6 }}>
        {sizes.map(s => {
          const on = state.gridSize === s;
          return (
            <button
              key={s}
              onClick={() => update({ gridSize: s })}
              style={{
                flex: 1,
                padding: '10px 0',
                background: on ? '#2a2520' : '#fff',
                color: on ? '#fff' : '#2a2520',
                border: `1px solid ${on ? '#2a2520' : '#d8d3c8'}`,
                borderRadius: 10,
                fontFamily: '"Nunito", sans-serif',
                fontWeight: 800,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >{s}×{s}</button>
          );
        })}
      </div>
      <div style={{ fontSize: 11, color: '#7a6f64', marginTop: 10, lineHeight: 1.4 }}>
        Applies to all gameplay artboards across directions.
      </div>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────
function App() {
  const [tweaks, update, show, setShow] = useTweaks(DEFAULTS);
  const handleClose = () => {
    setShow(false);
    window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*');
  };
  const g = tweaks.gridSize;
  const A = window.DirectionA, B = window.DirectionB, C = window.DirectionC;

  return (
    <React.Fragment>
      <DesignCanvas>
        <DCSection id="intro" title="Puzzle Game · 3 visual directions" subtitle="Casual adults · Brain teasers (image → word) · Mobile + desktop responsive · Pastel + rounded · Tweaks: answer length">
          <DCArtboard id="readme" label="Read me" width={420} height={520}>
            <ReadMe />
          </DCArtboard>
        </DCSection>

        <DCSection id="dir-a" title="Direction A · Soft Pastel" subtitle="Cream + peach · Nunito · Most Duolingo-ish, friendliest of the three">
          <DCArtboard id="a-home" label="A · Home" width={PHONE_W + 48} height={PHONE_H + 48}>
            <PhoneArtboard><A.Home gridSize={g} /></PhoneArtboard>
          </DCArtboard>
          <DCArtboard id="a-game" label="A · Active puzzle" width={PHONE_W + 48} height={PHONE_H + 48}>
            <PhoneArtboard><A.Game gridSize={g} /></PhoneArtboard>
          </DCArtboard>
          <DCArtboard id="a-stats" label="A · Progress / Stats" width={PHONE_W + 48} height={PHONE_H + 48}>
            <PhoneArtboard><A.Stats /></PhoneArtboard>
          </DCArtboard>
          <DCArtboard id="a-desktop" label="A · Desktop layout" width={1080 + 48} height={680 + 48}>
            <div style={{ padding: 24, background: '#f0eee9' }}>
              <DesktopFrame><A_DesktopGame gridSize={g} /></DesktopFrame>
            </div>
          </DCArtboard>
        </DCSection>

        <DCSection id="dir-b" title="Direction B · Editorial Pastel" subtitle="Refined · Fraunces serif display · Lots of whitespace, calm pacing">
          <DCArtboard id="b-home" label="B · Home" width={PHONE_W + 48} height={PHONE_H + 48}>
            <PhoneArtboard><B.Home gridSize={g} /></PhoneArtboard>
          </DCArtboard>
          <DCArtboard id="b-game" label="B · Active puzzle" width={PHONE_W + 48} height={PHONE_H + 48}>
            <PhoneArtboard><B.Game gridSize={g} /></PhoneArtboard>
          </DCArtboard>
          <DCArtboard id="b-stats" label="B · Progress / Stats" width={PHONE_W + 48} height={PHONE_H + 48}>
            <PhoneArtboard><B.Stats /></PhoneArtboard>
          </DCArtboard>
          <DCArtboard id="b-desktop" label="B · Desktop layout" width={1080 + 48} height={680 + 48}>
            <div style={{ padding: 24, background: '#f0eee9' }}>
              <DesktopFrame><window.B_DesktopGame gridSize={g} /></DesktopFrame>
            </div>
          </DCArtboard>
        </DCSection>

        <DCSection id="dir-c" title="Direction C · Playful Mint" subtitle="Energetic · Sticker accents · 2-tone shadows · For audiences who want a little more fun">
          <DCArtboard id="c-home" label="C · Home" width={PHONE_W + 48} height={PHONE_H + 48}>
            <PhoneArtboard><C.Home gridSize={g} /></PhoneArtboard>
          </DCArtboard>
          <DCArtboard id="c-game" label="C · Active puzzle" width={PHONE_W + 48} height={PHONE_H + 48}>
            <PhoneArtboard><C.Game gridSize={g} /></PhoneArtboard>
          </DCArtboard>
          <DCArtboard id="c-stats" label="C · Progress / Stats" width={PHONE_W + 48} height={PHONE_H + 48}>
            <PhoneArtboard><C.Stats /></PhoneArtboard>
          </DCArtboard>
          <DCArtboard id="c-desktop" label="C · Desktop layout" width={1080 + 48} height={680 + 48}>
            <div style={{ padding: 24, background: '#f0eee9' }}>
              <DesktopFrame><window.C_DesktopGame gridSize={g} /></DesktopFrame>
            </div>
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksFloating state={tweaks} update={update} show={show} onClose={handleClose} />
    </React.Fragment>
  );
}

function ReadMe() {
  return (
    <div style={{ padding: 28, fontFamily: '"Inter", system-ui, sans-serif', color: '#2a2520', height: '100%', overflow: 'auto', background: '#fffdfa' }}>
      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: '#c96442', letterSpacing: 1.2, textTransform: 'uppercase' }}>v1 · 3 directions</div>
      <div style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 900, fontSize: 24, marginTop: 6, lineHeight: 1.1 }}>Puzzle Game UI</div>
      <div style={{ color: '#7a6f64', fontSize: 13, marginTop: 8, lineHeight: 1.5 }}>
        Single-page brain-teaser puzzle game for casual adults. Three flow screens per direction (Home → Active puzzle → Progress / Stats), one desktop layout to demonstrate responsive scaling.
      </div>

      <div style={{ marginTop: 18, fontFamily: '"Nunito", sans-serif', fontWeight: 800, fontSize: 13 }}>Shared decisions</div>
      <ul style={{ color: '#5a5048', fontSize: 12, lineHeight: 1.6, paddingLeft: 18, marginTop: 4 }}>
        <li>Striped monospace placeholders stand in for real puzzle imagery — clearly marked as not-final.</li>
        <li>Single hint button per gameplay screen, with remaining count.</li>
        <li>Fixed difficulty per puzzle; answer length is a Tweak (3 / 4 / 6 letters).</li>
        <li>Bottom tab bar pattern is consistent so users always know where they are.</li>
      </ul>

      <div style={{ marginTop: 14, fontFamily: '"Nunito", sans-serif', fontWeight: 800, fontSize: 13 }}>How to compare</div>
      <ul style={{ color: '#5a5048', fontSize: 12, lineHeight: 1.6, paddingLeft: 18, marginTop: 4 }}>
        <li>Click any artboard's expand icon to view it fullscreen, or drag to reorder.</li>
        <li>Toggle <b>Tweaks</b> in the toolbar to flip the answer length between 3, 4, and 6 letters.</li>
        <li>Tell me which direction to take forward — I'll merge the bits you like.</li>
      </ul>

      <div style={{ marginTop: 14, fontFamily: '"Nunito", sans-serif', fontWeight: 800, fontSize: 13 }}>Next steps</div>
      <ul style={{ color: '#5a5048', fontSize: 12, lineHeight: 1.6, paddingLeft: 18, marginTop: 4 }}>
        <li>Pick a winning direction (or hybrid).</li>
        <li>Drop in real puzzle imagery.</li>
        <li>Move to a fully interactive prototype with drag/swap state.</li>
      </ul>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
