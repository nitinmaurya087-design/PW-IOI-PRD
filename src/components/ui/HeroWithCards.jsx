import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const ROTATIONS = [-18, -9, 0, 9, 18];
const DELAYS = [0.55, 0.4, 0.25, 0.4, 0.55];
const Z_INDICES = [10, 20, 30, 20, 10];

export default function HeroWithCards({
  eyebrow,
  title,
  highlightText,
  subtitle,
  action,
  cards = [],
}) {
  const displayCards = cards.slice(0, 5);
  const [step, setStep] = useState(195);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setStep(w < 640 ? 78 : w < 1024 ? 135 : 195);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <div className="relative w-full bg-[#07080B] text-white flex flex-col items-center pt-16 sm:pt-20 pb-0 text-center px-4 overflow-hidden">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-[460px] h-[460px] rounded-full bg-[#714B67]/22 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-[#017E84]/18 blur-[120px]"
      />

      <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-xs font-mono uppercase tracking-[0.2em] text-[#2DD4BF] font-semibold mb-3"
          >
            {eyebrow}
          </motion.p>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="font-hand font-bold text-5xl sm:text-7xl lg:text-[5.25rem] leading-[0.98] text-[#FDE047] drop-shadow-[0_8px_32px_rgba(253,224,71,0.24)]"
        >
          {title}
          {highlightText && (
            <>
              <br />
              <span className="text-white">{highlightText}</span>
            </>
          )}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: 'easeOut' }}
            className="mt-5 text-sm sm:text-base text-white/75 max-w-xl leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}

        {action && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.35 }}
            className="mt-7"
          >
            {action}
          </motion.div>
        )}
      </div>

      {/* 5-Card Fanned Bottom Arch */}
      <div className="relative z-10 mt-10 sm:mt-12 flex items-end justify-center w-full h-[300px] sm:h-[360px]">
        {displayCards.map((card, i) => (
          <motion.div
            key={card.title || i}
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: DELAYS[i] ?? 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute bottom-0 origin-bottom group"
            style={{
              rotate: ROTATIONS[i] ?? 0,
              zIndex: Z_INDICES[i] ?? 10,
              x: (i - 2) * step,
            }}
          >
            <div className="relative w-40 h-60 sm:w-52 sm:h-72 md:w-56 md:h-80 overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.65)] ring-1 ring-white/20 bg-[#161A23] transition-transform duration-300 group-hover:-translate-y-4">
              <img
                src={card.src}
                alt={card.alt || card.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/90 via-transparent to-transparent" />
              {card.title && (
                <div className="absolute bottom-3 left-3 right-3 text-left">
                  {card.tag && (
                    <span className="block text-[9px] font-mono uppercase tracking-wider text-[#FDE047]">
                      {card.tag}
                    </span>
                  )}
                  <span className="font-display font-bold text-xs sm:text-sm text-white leading-tight block truncate">
                    {card.title}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
