// Shared bits for all three directions: striped image placeholder, phone frame,
// status bar, simple icons. Kept lightweight — each direction styles its own
// chrome on top.

// ─── Striped monospace placeholder ─────────────────────────────────────────
// Use everywhere a real puzzle image will eventually go. The label is
// monospace so it reads as "not final" at a glance.
function PuzzlePlaceholder({ label = "puzzle.image", tone = "warm", radius = 20, style = {} }) {
  const palettes = {
    warm:    { bg: '#f6e8d8', stripe: '#eed7bf', text: '#a07a55' },
    peach:   { bg: '#fde2cf', stripe: '#f5cdb1', text: '#9a5a3b' },
    mint:    { bg: '#d8ecdb', stripe: '#bedcc4', text: '#3f7556' },
    lavender:{ bg: '#e4dcf2', stripe: '#cfc4e6', text: '#5e4d8a' },
    blush:   { bg: '#fadcdc', stripe: '#f0c2c2', text: '#9a4a55' },
    cream:   { bg: '#f4ecd8', stripe: '#e7dcc0', text: '#8a7544' },
    sky:     { bg: '#d8e6f2', stripe: '#bfd4e9', text: '#4a6a8a' },
  };
  const p = palettes[tone] || palettes.warm;
  return (
    <div style={{
      position: 'relative',
      borderRadius: radius,
      overflow: 'hidden',
      background: `repeating-linear-gradient(135deg, ${p.bg} 0 14px, ${p.stripe} 14px 28px)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style,
    }}>
      <div style={{
        fontFamily: '"JetBrains Mono", ui-monospace, monospace',
        fontSize: 11,
        letterSpacing: 0.4,
        color: p.text,
        background: 'rgba(255,255,255,0.55)',
        padding: '4px 9px',
        borderRadius: 999,
        backdropFilter: 'blur(2px)',
      }}>{label}</div>
    </div>
  );
}

// ─── Tiny phone frame ──────────────────────────────────────────────────────
// Not iOS-branded — generic rounded device. Lets each direction live inside
// a phone-shaped artboard while still showing it side-by-side with desktop.
function PhoneFrame({ children, width = 320, height = 680, bezel = '#1f1d1a', screenBg = '#fff', radius = 44 }) {
  return (
    <div style={{
      width, height,
      background: bezel,
      borderRadius: radius,
      padding: 8,
      boxShadow: '0 24px 60px -20px rgba(40,30,20,0.18), 0 6px 18px -6px rgba(40,30,20,0.12)',
    }}>
      <div style={{
        width: '100%', height: '100%',
        background: screenBg,
        borderRadius: radius - 8,
        overflow: 'hidden',
        position: 'relative',
      }}>{children}</div>
    </div>
  );
}

function StatusBar({ color = '#1f1d1a' }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '14px 22px 6px', fontFamily: 'Nunito, system-ui', fontWeight: 700, fontSize: 13, color,
    }}>
      <span>9:41</span>
      <span style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        <span style={{ width: 16, height: 9, border: `1.4px solid ${color}`, borderRadius: 2, position: 'relative', display: 'inline-block' }}>
          <span style={{ position: 'absolute', inset: 1, background: color, borderRadius: 1, width: '70%' }} />
        </span>
      </span>
    </div>
  );
}

// ─── Icon set ──────────────────────────────────────────────────────────────
// Stroke-based, all 1.6px weight, sized via parent font-size or width prop.
const Icon = {
  home: (p={}) => (<svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke={p.c||'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2v-9z"/></svg>),
  grid: (p={}) => (<svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke={p.c||'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>),
  bolt: (p={}) => (<svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke={p.c||'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>),
  user: (p={}) => (<svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke={p.c||'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>),
  bulb: (p={}) => (<svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke={p.c||'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.4 1 2.3v1h6v-1c0-.9.3-1.7 1-2.3A7 7 0 0 0 12 2z"/></svg>),
  arrow: (p={}) => (<svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke={p.c||'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>),
  back: (p={}) => (<svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke={p.c||'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>),
  flame: (p={}) => (<svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke={p.c||'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2s4 4 4 9a4 4 0 0 1-8 0c0-2 1-3 1-3s-3 2-3 6a6 6 0 0 0 12 0c0-6-6-12-6-12z"/></svg>),
  trophy: (p={}) => (<svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke={p.c||'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4a3 3 0 0 0 3 3M17 6h3a3 3 0 0 1-3 3"/></svg>),
  check: (p={}) => (<svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke={p.c||'currentColor'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4 10-10"/></svg>),
  lock: (p={}) => (<svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke={p.c||'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>),
  pause: (p={}) => (<svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke={p.c||'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5v14M15 5v14"/></svg>),
  shuffle: (p={}) => (<svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke={p.c||'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5M4 20l17-17M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>),
};

Object.assign(window, { PuzzlePlaceholder, PhoneFrame, StatusBar, Icon });
