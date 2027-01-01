import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const STAGGER = 0.025;

// Clean React + Vite adaptation of @skiper58 TextRoll
// Smooth vertical letter-by-letter roll on hover (accessible & reduced-motion safe).
export default function TextRoll({ children, className = '', center = false }) {
  const shouldReduceMotion = useReducedMotion();
  const text = String(children || '');

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      initial="initial"
      whileHover="hovered"
      className={`relative inline-block overflow-hidden align-bottom ${className}`}
      style={{ lineHeight: 1.15 }}
    >
      <span className="block" aria-hidden="true">
        {text.split('').map((l, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (text.length - 1) / 2)
            : STAGGER * i;
          return (
            <motion.span
              key={`top-${i}`}
              className="inline-block"
              variants={{ initial: { y: 0 }, hovered: { y: '-100%' } }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1], delay }}
            >
              {l === ' ' ? '\u00A0' : l}
            </motion.span>
          );
        })}
      </span>

      <span className="absolute inset-0 block" aria-hidden="true">
        {text.split('').map((l, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (text.length - 1) / 2)
            : STAGGER * i;
          return (
            <motion.span
              key={`bot-${i}`}
              className="inline-block text-[#FF4D29]"
              variants={{ initial: { y: '100%' }, hovered: { y: 0 } }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1], delay }}
            >
              {l === ' ' ? '\u00A0' : l}
            </motion.span>
          );
        })}
      </span>
      <span className="sr-only">{text}</span>
    </motion.span>
  );
}
