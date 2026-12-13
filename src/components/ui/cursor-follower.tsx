'use client';

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { useEffect, useState } from 'react';

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, canvas';

/**
 * A hexagon outline that trails the native cursor and turns over anything
 * clickable. Elements with `data-cursor="label"` also show that label next to
 * it, so a whole-row link reads as clickable. The native cursor stays visible.
 * Off for touch devices and reduced motion.
 */
export function CursorFollower() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setEnabled(finePointer && !reduceMotion);
  }, [reduceMotion]);

  useEffect(() => {
    if (!enabled) return;
    function updateTarget(target: Element | null) {
      const labelled = target?.closest<HTMLElement>('[data-cursor]');
      setLabel(labelled?.dataset.cursor ?? null);
      setHovering(Boolean(labelled || target?.closest(INTERACTIVE)));
    }
    function onMove(event: PointerEvent) {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      updateTarget(event.target as Element | null);
    }
    // Scrolling moves content under a still pointer; re-check what it is over.
    function onScroll() {
      updateTarget(document.elementFromPoint(x.get(), y.get()));
    }
    function onLeave() {
      setVisible(false);
    }
    window.addEventListener('pointermove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = label ? 60 : hovering ? 44 : 22;
  return (
    <motion.div
      aria-hidden
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-[70]"
    >
      <motion.div
        animate={{
          width: size,
          height: size,
          marginLeft: -size / 2,
          marginTop: -size / 2,
          opacity: visible ? 1 : 0,
          rotate: hovering ? 90 : 0,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        className="mix-blend-difference"
      >
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <polygon
            points="50,2 92,26 92,74 50,98 8,74 8,26"
            fill="none"
            stroke="white"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </motion.div>
      <AnimatePresence>
        {label && visible && (
          <motion.span
            key={label}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute left-9 top-0 -translate-y-1/2 whitespace-nowrap bg-accent px-2.5 py-1 font-mono text-[0.7rem] font-medium tracking-wide text-accent-ink"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
