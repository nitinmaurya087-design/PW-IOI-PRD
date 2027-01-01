import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const GLYPHS = Array.from('░▒▓█▌▐▀▄0123456789ABCDEF');

// Clean, zero-dependency React + Vite adaptation of @bjork DecodeText
// Cycles words with deterministic glyph scramble-decode + coral lock-in flash.
export default function DecodeText({
  words = ['PW Institute of Innovation'],
  interval = 3200,
  scrambleMs = 45,
  stepPerTick = 0.42,
  accentColor = '#FF4D29',
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const list = useMemo(() => (Array.isArray(words) && words.length ? words : [String(words)]), [words]);
  const [wordIdx, setWordIdx] = useState(0);
  const [display, setDisplay] = useState(list[0]);
  const [scrambling, setScrambling] = useState(false);
  const timerRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const target = list[wordIdx];
    if (shouldReduceMotion) {
      setDisplay(target);
      return;
    }

    let iteration = 0;
    setScrambling(true);

    rafRef.current = window.setInterval(() => {
      const next = Array.from(target)
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < iteration) return ch;
          return GLYPHS[(Math.floor(Math.random() * GLYPHS.length))];
        })
        .join('');
      setDisplay(next);
      iteration += stepPerTick;

      if (iteration >= target.length) {
        window.clearInterval(rafRef.current);
        setDisplay(target);
        setScrambling(false);
      }
    }, scrambleMs);

    return () => {
      if (rafRef.current) window.clearInterval(rafRef.current);
    };
  }, [wordIdx, list, scrambleMs, stepPerTick, shouldReduceMotion]);

  useEffect(() => {
    if (list.length <= 1 || shouldReduceMotion) return;
    timerRef.current = window.setInterval(() => {
      setWordIdx((prev) => (prev + 1) % list.length);
    }, interval);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [list.length, interval, shouldReduceMotion]);

  return (
    <span
      className={`inline-block transition-colors duration-300 ${className}`}
      style={{ color: scrambling ? accentColor : undefined }}
      aria-label={list[wordIdx]}
    >
      {display}
    </span>
  );
}
