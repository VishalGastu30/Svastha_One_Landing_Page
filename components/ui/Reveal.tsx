'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type Direction = 'up' | 'left' | 'right';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: Direction;
}

const VARIANTS: Record<
  Direction,
  { initial: Record<string, number>; animate: Record<string, number> }
> = {
  up:    { initial: { opacity: 0, y: 18 },  animate: { opacity: 1, y: 0 } },
  left:  { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 } },
  right: { initial: { opacity: 0, x: 20 },  animate: { opacity: 1, x: 0 } },
};

export function Reveal({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}: RevealProps) {
  const reducedMotion = useReducedMotion();
  const v = VARIANTS[direction];

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={v.initial}
      whileInView={v.animate}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
