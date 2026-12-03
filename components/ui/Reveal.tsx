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

const OFFSET: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 12 },
  left: { x: -12 },
  right: { x: 12 },
};

export function Reveal({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}: RevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, ...OFFSET[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.4, delay: Math.min(delay, 0.16), ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
