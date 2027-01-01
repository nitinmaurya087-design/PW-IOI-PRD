import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

function RevealWord({ word, progress, range, color }) {
  const opacity = useTransform(progress, range, [0.32, 1]);
  return (
    <motion.span
      style={{ opacity, color }}
      className="inline-block mr-[0.26em] transition-all duration-150 hover:!opacity-100 hover:scale-[1.04] cursor-default"
    >
      {word}
    </motion.span>
  );
}

// Scroll-Lit Reading Text supporting custom rich brand colors (Plum, Teal, Ink, etc.)
export default function ScrollHighlightText({ text, color = '#0E1116', className = '' }) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const words = String(text || '').split(' ');

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 85%', 'end 45%'],
  });

  if (shouldReduceMotion) {
    return (
      <p style={{ color }} className={className}>
        {text}
      </p>
    );
  }

  return (
    <p ref={ref} className={`flex flex-wrap ${className}`}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1 / Math.max(words.length * 0.55, 1));
        return (
          <RevealWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
            color={color}
          />
        );
      })}
    </p>
  );
}
