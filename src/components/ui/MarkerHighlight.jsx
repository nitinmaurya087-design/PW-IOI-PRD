import React from 'react';
import { motion } from 'framer-motion';

// Odoo-inspired organic hand-drawn brush underline for key headline words
export default function MarkerHighlight({ children, color = '#FF4D29', className = '' }) {
  return (
    <span className={`relative inline-block whitespace-nowrap ${className}`}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 18"
        fill="none"
        preserveAspectRatio="none"
        className="absolute -bottom-1.5 left-0 w-full h-3 sm:h-4 pointer-events-none z-0"
      >
        <motion.path
          d="M3 13 C 58 4, 152 3, 217 11"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.8 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
      </svg>
    </span>
  );
}
