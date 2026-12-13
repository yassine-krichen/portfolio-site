'use client';

import { useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

const POOL = 'abcdefghijklmnopqrstuvwxyz/_-~.<>01';

/**
 * Decodes the text from random characters the first time it scrolls into
 * view, like a terminal resolving a path. Screen readers get the real text.
 */
export function ScrambleText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    let frame = 0;
    let step = 0;
    const total = text.length * 2 + 6;
    const id = window.setInterval(() => {
      step++;
      const resolved = Math.floor((step / total) * text.length);
      setShown(
        text
          .split('')
          .map((char, i) =>
            i < resolved || char === ' ' ? char : POOL[(Math.random() * POOL.length) | 0]
          )
          .join('')
      );
      if (step >= total) {
        window.clearInterval(id);
        setShown(text);
      }
    }, 28);
    frame = id;
    return () => window.clearInterval(frame);
  }, [inView, reduceMotion, text]);

  return (
    <span ref={ref} aria-label={text}>
      <span aria-hidden>{shown}</span>
    </span>
  );
}
