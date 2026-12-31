import React, { useEffect, useRef, useState } from 'react';

interface GlitchDecodeTextProps {
  text: string;
  className?: string;
  trigger?: boolean;
  scrambleOnHover?: boolean;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#%*';

/**
 * Digital CRT character-decode reveal (inspired by reference video 00:05).
 * Resolves quickly into the exact text without layout shift or blocking screen readers.
 */
export const GlitchDecodeText: React.FC<GlitchDecodeTextProps> = ({
  text,
  className = '',
  trigger = true,
  scrambleOnHover = false,
}) => {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number>(0);

  const runDecode = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return;
    }
    cancelAnimationFrame(frameRef.current);
    const start = performance.now();
    const duration = Math.min(720, Math.max(360, text.length * 26));

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const settledCount = Math.floor(progress * text.length);

      let out = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === ' ' || ch === '/' || ch === '·' || i < settledCount) {
          out += ch;
        } else if (i < settledCount + 4) {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        } else {
          out += ch;
        }
      }
      setDisplay(out);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (trigger) {
      runDecode();
    }
    return () => cancelAnimationFrame(frameRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger, text]);

  return (
    <span
      className={className}
      aria-label={text}
      onMouseEnter={scrambleOnHover ? runDecode : undefined}
    >
      <span aria-hidden="true">{display}</span>
    </span>
  );
};
