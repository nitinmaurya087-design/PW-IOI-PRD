import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

// Lightweight GPU-accelerated 3D perspective tilt wrapper with soft specular glare.
// Respects prefers-reduced-motion and degrades gracefully on touch devices.
export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 6,
  glare = true,
  onClick,
  as = 'div',
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 22 });
  const y = useSpring(rawY, { stiffness: 180, damping: 22 });

  const rotateY = useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const rotateX = useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const glareX = useTransform(x, [-0.5, 0.5], ['15%', '85%']);
  const glareY = useTransform(y, [-0.5, 0.5], ['15%', '85%']);

  const handleMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  const MotionTag = as === 'article' ? motion.article : as === 'button' ? motion.button : motion.div;

  return (
    <MotionTag
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={
        shouldReduceMotion
          ? {}
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
      }
      className={`relative ${className}`}
      {...rest}
    >
      {children}
      {glare && !shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{
            opacity: hovered ? 0.16 : 0,
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) =>
                `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.85), transparent 62%)`
            ),
          }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
        />
      )}
    </MotionTag>
  );
}
