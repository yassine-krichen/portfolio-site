'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { useRef, type CSSProperties } from 'react';

import type { FlowStep } from '@/content/project-flows';
import { EASE_OUT } from '@/lib/motion';

type FlowDiagramProps = {
  steps: FlowStep[];
  color: string;
};

/**
 * The pipeline as numbered steps joined by a rail. The amber rail fills as the
 * diagram scrolls through the viewport, so reading position and data flow
 * move together. Horizontal on large screens, vertical below.
 */
export function FlowDiagram({ steps, color }: FlowDiagramProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 85%', 'end 40%'],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div ref={ref} className="relative">
      {/* vertical rail (below lg) */}
      <div aria-hidden className="absolute bottom-0 left-[0.6875rem] top-0 w-px bg-hairline lg:hidden" />
      <motion.div
        aria-hidden
        style={reduceMotion ? { background: color } : { scaleY: fill, background: color }}
        className="absolute bottom-0 left-[0.6875rem] top-0 w-px origin-top lg:hidden"
      />
      {/* horizontal rail (lg and up) */}
      <div aria-hidden className="absolute left-0 right-0 top-[0.6875rem] hidden h-px bg-hairline lg:block" />
      <motion.div
        aria-hidden
        style={reduceMotion ? { background: color } : { scaleX: fill, background: color }}
        className="absolute left-0 right-0 top-[0.6875rem] hidden h-px origin-left lg:block"
      />

      <ol
        className="relative grid gap-6 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))] lg:gap-4"
        style={{ '--cols': steps.length } as CSSProperties}
      >
        {steps.map((step, i) => (
          <motion.li
            key={step.label}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.55, ease: EASE_OUT, delay: i * 0.07 }}
            className="flex gap-4 lg:block"
          >
            <span
              aria-hidden
              style={step.gate ? { background: color, borderColor: color } : undefined}
              className={`flex h-[1.375rem] w-[1.375rem] shrink-0 items-center justify-center border font-mono text-[0.6rem] ${
                step.gate ? 'text-accent-ink' : 'border-hairline bg-bg text-muted'
              }`}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="lg:mt-4 lg:pr-3">
              <p className="font-display text-base font-semibold leading-snug tracking-tight text-text">
                {step.label}
                {step.gate && <span className="sr-only"> (decision point)</span>}
              </p>
              <p className="mt-1 font-mono text-[0.7rem] leading-relaxed text-muted">
                {step.detail}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
