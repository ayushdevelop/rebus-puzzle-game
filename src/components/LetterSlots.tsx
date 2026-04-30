'use client';

import { useEffect, useRef } from 'react';

interface SlotData {
  char: string;
  locked: boolean;
}

interface Props {
  letters: SlotData[];
  shaking: boolean;
  onClick?: () => void;
}

export default function LetterSlots({ letters, shaking, onClick }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!shaking || !containerRef.current) return;
    containerRef.current.classList.remove('shake');
    // Force reflow
    void containerRef.current.offsetWidth;
    containerRef.current.classList.add('shake');
  }, [shaking]);

  // Pick slot size based on answer length to fit on screen
  const count = letters.length;
  const slotW  = count <= 6  ? 44
               : count <= 8  ? 38
               : count <= 10 ? 32
               : 28;
  const slotH  = slotW + 6;
  const fontSize = count <= 6 ? 20 : count <= 8 ? 17 : count <= 10 ? 14 : 12;
  const gap      = count <= 8 ? 6 : 4;

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      className="flex justify-center flex-wrap cursor-text"
      style={{ gap }}
    >
      {letters.map(({ char, locked }, i) => {
        const filled = char !== '';
        const bg  = locked ? '#bfa9e0' : filled ? 'var(--primary)' : 'var(--surface)';
        const fg  = locked || filled ? '#fff' : 'var(--ink-soft)';
        const border = locked
          ? '1.5px solid #9d7fd0'
          : filled
          ? '1.5px solid var(--primary-deep)'
          : '1.5px solid var(--border)';

        return (
          <div
            key={i}
            className={filled && !locked ? 'slot-pop' : ''}
            style={{
              width: slotW,
              height: slotH,
              background: bg,
              border,
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Nunito, system-ui, sans-serif',
              fontWeight: 900,
              fontSize,
              color: fg,
              transition: 'background 0.15s, border-color 0.15s',
            }}
          >
            {char
              ? char
              : i === letters.findIndex((l) => !l.locked && l.char === '')
                ? <span style={{ width: 1.5, height: fontSize * 0.8, background: 'var(--ink-soft)', display: 'block', borderRadius: 1, animation: 'blink 1s step-end infinite' }} />
                : null
            }
          </div>
        );
      })}

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
    </div>
  );
}
