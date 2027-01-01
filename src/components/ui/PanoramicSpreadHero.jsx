import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useMotionValueEvent,
} from 'framer-motion';

const PROGRESS_SPRING = { stiffness: 80, damping: 25, mass: 0.5, restDelta: 0.001 };
const PARALLAX_SPRING = { stiffness: 50, damping: 25, mass: 0.5 };

function usePointerTilt(active, enabled) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const tiltX = useSpring(rawX, PARALLAX_SPRING);
  const tiltY = useSpring(rawY, PARALLAX_SPRING);

  useEffect(() => {
    if (!enabled || !active) {
      rawX.set(0);
      rawY.set(0);
      return;
    }
    const onMove = (e) => {
      rawX.set((e.clientY / window.innerHeight - 0.5) * -10);
      rawY.set((e.clientX / window.innerWidth - 0.5) * 10);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [active, enabled, rawX, rawY]);

  return { tiltX, tiltY };
}

function generatePanoramicCards(items) {
  const total = items.length;
  const centerIndex = (total - 1) / 2;

  return items.map((item, i) => {
    const offset = i - centerIndex;
    const absOffset = Math.abs(offset);
    const zIndex = Math.round(20 - absOffset);

    return {
      item,
      z: zIndex,
      desktop: {
        stacked: { x: offset * 1.8, y: offset * -1.8, rotateZ: offset * 2.2, rotateY: 0 },
        panoramic: {
          x: offset * 15.5,
          y: absOffset * 2.8,
          rotateZ: offset * 1.4,
          rotateY: offset * -10,
          scale: Math.max(0.72, 1 - absOffset * 0.045),
        },
        size: { w: '20vw', h: '34vh', ml: '-10vw', mt: '-17vh' },
      },
      mobile: {
        stacked: { x: offset * 1.2, y: offset * -1.2, rotateZ: offset * 2.5, rotateY: 0 },
        panoramic: {
          x: offset * 14,
          y: absOffset * 4.5,
          rotateZ: offset * 1.8,
          rotateY: offset * -12,
          scale: Math.max(0.75, 1 - absOffset * 0.04),
        },
        size: { w: '46vw', h: '32vh', ml: '-23vw', mt: '-16vh' },
      },
    };
  });
}

function GalleryCard({ card, progress, isMobile }) {
  const { item, desktop, mobile, z } = card;
  const activeLayout = isMobile ? mobile : desktop;
  const { stacked, panoramic, size } = activeLayout;

  const ease = useTransform(progress, (p) =>
    p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
  );

  const xRaw = useTransform(ease, [0, 1], [stacked.x, panoramic.x]);
  const yRaw = useTransform(ease, [0, 1], [stacked.y, panoramic.y]);
  const x = useTransform(xRaw, (v) => `${v}vw`);
  const y = useTransform(yRaw, (v) => `${v}vh`);

  const rotateZ = useTransform(ease, [0, 1], [stacked.rotateZ, panoramic.rotateZ]);
  const rotateY = useTransform(ease, [0, 1], [stacked.rotateY, panoramic.rotateY]);
  const scale = useTransform(ease, [0, 1], [0.78, panoramic.scale]);

  return (
    <div className="absolute left-1/2 top-[63%] pointer-events-none" style={{ zIndex: z }}>
      <motion.div
        className="will-change-transform cursor-pointer pointer-events-auto shadow-2xl shadow-black/50 rounded-xl"
        style={{
          width: size.w,
          height: size.h,
          marginLeft: size.ml,
          marginTop: size.mt,
          x,
          y,
          rotateZ,
          rotateY,
          scale,
          transformOrigin: 'center center -50px',
        }}
      >
        <div className="group relative h-full w-full overflow-hidden bg-white p-2 pb-3 rounded-xl ring-1 ring-white/15 flex flex-col">
          <div className="relative flex-1 w-full overflow-hidden rounded-lg bg-[#0E1116]">
            <img
              src={item.src}
              alt={item.alt || item.title}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/70 via-transparent to-transparent" />
            {item.badge && (
              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#07080B]/80 backdrop-blur-md text-[9px] font-mono font-bold text-[#FDE047] uppercase tracking-wider">
                {item.badge}
              </span>
            )}
          </div>
          <div className="pt-2 px-1 text-left">
            <h4 className="font-display font-bold text-xs sm:text-sm text-[#0E1116] truncate">
              {item.title}
            </h4>
            {item.subtitle && (
              <p className="text-[10px] text-[#5F6672] truncate mt-0.5">{item.subtitle}</p>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function PanoramicSpreadHero({
  items = [],
  eyebrow = 'Exhibition',
  title = 'Curated Space.',
  description = 'Scroll to unspool the collection. Leveraging 3D spatial transforms to bend the digital layout dynamically around the viewer.',
}) {
  const wrapRef = useRef(null);
  const reduce = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const cards = useMemo(() => generatePanoramicCards(items), [items]);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, PROGRESS_SPRING);
  const progress = useTransform(smoothProgress, [0.1, 0.85], [0, 1]);

  const [spread, setSpread] = useState(false);
  useMotionValueEvent(progress, 'change', (p) => setSpread(p > 0.92));

  const { tiltX, tiltY } = usePointerTilt(spread, !reduce);

  const textY = useTransform(progress, [0.1, 1], ['0vh', '-2vh']);
  const textScale = useTransform(progress, [0.1, 1], [0.95, 1]);
  const textOpacity = useTransform(progress, [0.05, 0.45], [0.85, 1]);

  return (
    <section
      ref={wrapRef}
      className="relative w-full h-[260vh] bg-[#07080B] text-white border-y border-white/10"
    >
      <div
        className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center"
        style={{ perspective: '1200px' }}
      >
        {/* Subtle Plum & Teal Dark Ambient Light */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-40 blur-[130px]">
          <div className="w-[46vw] h-[46vw] rounded-full bg-[#714B67]/60" />
          <div className="w-[38vw] h-[38vw] -ml-[20vw] rounded-full bg-[#017E84]/45" />
        </div>

        {/* 3D Polaroid Arch Container */}
        <motion.div
          className="absolute inset-0 z-10 flex items-center justify-center"
          style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
        >
          {cards.map((card, i) => (
            <GalleryCard
              key={`${card.item.title}-${i}`}
              card={card}
              progress={progress}
              isMobile={isMobile}
            />
          ))}
        </motion.div>

        {/* Editorial Typography — Fixed cleanly above the 3D card arch with zero clipping */}
        <motion.div
          className="pointer-events-none absolute top-[18vh] sm:top-[20vh] z-[25] flex flex-col items-center text-center px-6"
          style={{ y: textY, scale: textScale, opacity: textOpacity }}
        >
          <span className="text-xs uppercase tracking-[0.36em] font-mono font-semibold text-[#FDE047] mb-3">
            {eyebrow}
          </span>
          <h2 className="font-hand font-bold text-5xl sm:text-6xl lg:text-7xl text-[#2DD4BF] leading-none drop-shadow-[0_8px_30px_rgba(45,212,191,0.28)]">
            {title}
          </h2>
          <p className="mt-4 max-w-[46ch] text-xs sm:text-sm text-white/75 leading-relaxed">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
