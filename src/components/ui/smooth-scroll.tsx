'use client';

import Lenis from 'lenis';
import { useReducedMotion } from 'motion/react';
import { useEffect } from 'react';

/**
 * Lenis inertia scrolling for the whole page. Off when the visitor prefers
 * reduced motion. In-page anchor links go through Lenis so they glide too.
 */
export function SmoothScroll() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({ duration: 1.15, anchors: { offset: -56 } });
    let frame = requestAnimationFrame(function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [reduceMotion]);

  return null;
}
