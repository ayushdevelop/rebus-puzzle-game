'use client';

import { ClassicVisual, GraphicElement, InlinePart } from '@/types';

// ── shared text style ─────────────────────────────────────────────────────
const BASE: React.CSSProperties = {
  fontFamily: 'Nunito, system-ui, sans-serif',
  fontWeight: 900,
  letterSpacing: 1,
  color: 'var(--ink)',
};

function Word({ text, size = 28, style }: { text: string; size?: number; style?: React.CSSProperties }) {
  return (
    <span style={{ ...BASE, fontSize: size, textTransform: 'uppercase', ...style }}>
      {text}
    </span>
  );
}

function HRule() {
  return (
    <div style={{ width: '100%', height: 2.5, background: 'var(--ink)', borderRadius: 2, margin: '6px 0' }} />
  );
}

// ── inline part styles ────────────────────────────────────────────────────
function InlinePartEl({ part, baseSize }: { part: InlinePart; baseSize: number }) {
  const text = part.text.toUpperCase();
  const s = part.style ?? 'normal';

  if (s === 'strike') {
    return (
      <span style={{ ...BASE, fontSize: baseSize, textDecoration: 'line-through', textDecorationThickness: 3, color: 'var(--ink-soft)' }}>
        {text}
      </span>
    );
  }
  if (s === 'big') {
    return <span style={{ ...BASE, fontSize: baseSize * 1.45 }}>{text}</span>;
  }
  if (s === 'small') {
    return <span style={{ ...BASE, fontSize: baseSize * 0.6, color: 'var(--ink-soft)' }}>{text}</span>;
  }
  if (s === 'super') {
    return <span style={{ ...BASE, fontSize: baseSize * 0.7, verticalAlign: 'super' }}>{text}</span>;
  }
  if (s === 'sub') {
    return <span style={{ ...BASE, fontSize: baseSize * 0.7, verticalAlign: 'sub' }}>{text}</span>;
  }
  if (s === 'reverse') {
    return (
      <span style={{ ...BASE, fontSize: baseSize, display: 'inline-block', transform: 'scaleX(-1)' }}>
        {text}
      </span>
    );
  }
  return <span style={{ ...BASE, fontSize: baseSize }}>{text}</span>;
}

// ── layout renderers ──────────────────────────────────────────────────────

function StackLayout({ top, bottom }: { top: string; bottom: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <Word text={top} size={32} />
      <HRule />
      <Word text={bottom} size={32} />
    </div>
  );
}

function RepeatLayout({ word, times }: { word: string; times: number }) {
  const size = times > 3 ? 22 : 28;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center', alignItems: 'center' }}>
      {Array.from({ length: times }).map((_, i) => (
        <Word key={i} text={word} size={size} />
      ))}
    </div>
  );
}

function BetweenLayout({ left, right }: { left: string; right: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
      <Word text={left} size={26} />
      <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--ink-soft)' }} />
        ))}
      </div>
      <Word text={right} size={26} />
    </div>
  );
}

function InsideLayout({ container, content, position }: { container: string; content: string; position: 'in' | 'out' }) {
  const boxStyle: React.CSSProperties = {
    border: '3px solid var(--ink)',
    borderRadius: 12,
    padding: '10px 18px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  if (position === 'in') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div style={boxStyle}>
          <Word text={content} size={26} />
        </div>
        <Word text={container} size={16} style={{ color: 'var(--ink-soft)', letterSpacing: 3 }} />
      </div>
    );
  }

  // position === 'out': content is OUTSIDE the box
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
      <Word text={content} size={26} />
      <div style={boxStyle}>
        <Word text={container} size={22} />
      </div>
    </div>
  );
}

function AboveLineLayout({ text }: { text: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, width: '100%' }}>
      <Word text={text} size={30} />
      <HRule />
    </div>
  );
}

function SplitLayout({ text }: { text: string }) {
  const upper = text.toUpperCase();
  const mid   = Math.ceil(upper.length / 2);
  const left  = upper.slice(0, mid);
  const right = upper.slice(mid);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <span style={{ ...BASE, fontSize: 28, borderRight: '3px solid var(--ink)', paddingRight: 6 }}>{left}</span>
      <span style={{ ...BASE, fontSize: 28, paddingLeft: 6 }}>{right}</span>
    </div>
  );
}

function GraphicLayout({ elements }: { elements: GraphicElement[] }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
      {elements.map((el, i) => {
        if (el.type === 'emoji') {
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
              <div style={{
                width: 60, height: 60,
                background: 'var(--bg)', border: '2px solid var(--border)',
                borderRadius: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 34,
              }}>
                {el.emoji}
              </div>
              <span style={{
                fontFamily: 'Nunito, system-ui, sans-serif',
                fontWeight: 700, fontSize: 9,
                color: 'var(--ink-soft)',
                textTransform: 'uppercase', letterSpacing: 0.5,
              }}>
                {el.label}
              </span>
            </div>
          );
        }
        if (el.type === 'letter') {
          return (
            <div key={i} style={{
              width: 52, height: 52,
              background: 'var(--ink)',
              borderRadius: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Nunito, system-ui, sans-serif',
              fontWeight: 900, fontSize: 26,
              color: 'var(--surface)',
            }}>
              {el.text.toUpperCase()}
            </div>
          );
        }
        if (el.type === 'op') {
          return (
            <span key={i} style={{
              fontFamily: 'Nunito, system-ui, sans-serif',
              fontWeight: 900, fontSize: 26,
              color: 'var(--ink-soft)',
              lineHeight: 1,
            }}>
              {el.symbol}
            </span>
          );
        }
        return null;
      })}
    </div>
  );
}

function InlineLayout({ parts }: { parts: InlinePart[] }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
      {parts.map((p, i) => <InlinePartEl key={i} part={p} baseSize={26} />)}
    </div>
  );
}

// ── main export ───────────────────────────────────────────────────────────

export default function ClassicRebusDisplay({ visual }: { visual: ClassicVisual }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 90 }}>
      {visual.type === 'stack'      && <StackLayout    top={visual.top} bottom={visual.bottom} />}
      {visual.type === 'repeat'     && <RepeatLayout   word={visual.word} times={visual.times} />}
      {visual.type === 'between'    && <BetweenLayout  left={visual.left} right={visual.right} />}
      {visual.type === 'inside'     && <InsideLayout   container={visual.container} content={visual.content} position={visual.position} />}
      {visual.type === 'above-line' && <AboveLineLayout text={visual.text} />}
      {visual.type === 'split'      && <SplitLayout    text={visual.text} />}
      {visual.type === 'inline'     && <InlineLayout   parts={visual.parts} />}
      {visual.type === 'graphic'    && <GraphicLayout  elements={visual.elements} />}
    </div>
  );
}
