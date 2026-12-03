'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/** Thin cobalt progress rail pinned to the top of the viewport.
 *  Uses native CSS scroll-driven animation when supported; falls back to Framer Motion. */
export function ScrollRail() {
  const reduced = useReducedMotion();
  const [nativeSupported, setNativeSupported] = useState(true);

  useEffect(() => {
    setNativeSupported(
      typeof CSS !== 'undefined' && CSS.supports('animation-timeline', 'scroll()')
    );
  }, []);

  if (reduced) return null;

  if (nativeSupported) {
    return <div aria-hidden="true" className="scroll-rail scroll-rail-native" />;
  }

  return <ScrollRailFallback />;
}

function ScrollRailFallback() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return <motion.div aria-hidden="true" className="scroll-rail" style={{ scaleX }} />;
}
