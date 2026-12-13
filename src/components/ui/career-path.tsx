'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { useRef, type CSSProperties } from 'react';

import { EASE_OUT } from '@/lib/motion';

import { OrgLogo, type OrgLogoKey } from './org-logo';

type Stop = {
  when: string;
  title: string;
  detail: string;
  logo?: OrgLogoKey;
};

// Dates and facts mirror the experience and education entries in site.ts.
const STOPS: Stop[] = [
  { when: '2022', title: 'ISET Charguia', detail: 'B.Sc. starts', logo: 'iset' },
  { when: 'Jan 2023', title: 'AHEADIT', detail: 'first internship, an ERP', logo: 'aheadit' },
  { when: 'Jan 2024', title: 'TouchDown Apps', detail: 'CRM performance', logo: 'touchdown' },
  { when: 'Feb 2025', title: 'Sofrecom · Orange', detail: 'TickIT ships to production', logo: 'sofrecom' },
  { when: 'Jul 2025', title: 'Valedictorian', detail: '1st all three years, best capstone', logo: 'iset' },
  { when: 'Sep 2025', title: 'INSAT', detail: 'engineering cycle', logo: 'insat' },
  { when: 'Jul 2026', title: 'ST2i', detail: 'AdéquIA, agentic RAG, solo', logo: 'st2i' },
  { when: 'now', title: 'Building', detail: 'open source + freelance' },
];

/** The path so far, drawn left to right as it scrolls into view. */
export function CareerPath() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="absolute bottom-0 left-[1.0625rem] top-0 w-px bg-hairline lg:hidden" />
      <motion.div
        aria-hidden
        style={reduceMotion ? undefined : { scaleY: fill }}
        className="absolute bottom-0 left-[1.0625rem] top-0 w-px origin-top bg-accent lg:hidden"
      />
      <div aria-hidden className="absolute left-0 right-0 top-4 hidden h-px bg-hairline lg:block" />
      <motion.div
        aria-hidden
        style={reduceMotion ? undefined : { scaleX: fill }}
        className="absolute left-0 right-0 top-4 hidden h-px origin-left bg-accent lg:block"
      />

      <ol
        className="relative grid gap-6 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:gap-3"
        style={{ '--n': STOPS.length } as CSSProperties}
      >
        {STOPS.map((stop, i) => (
          <motion.li
            key={`${stop.when}-${stop.title}`}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.5, ease: EASE_OUT, delay: i * 0.08 }}
            className="flex items-start gap-4 lg:block"
          >
            {stop.logo ? (
              <OrgLogo logo={stop.logo} size="sm" />
            ) : (
              <span className="relative flex h-8 w-8 items-center justify-center border border-accent bg-bg">
                <span className="h-2 w-2 animate-pulse bg-accent" />
              </span>
            )}
            <div className="lg:mt-4">
              <p className="font-mono text-[0.65rem] tracking-widest text-accent uppercase">
                {stop.when}
              </p>
              <p className="mt-1 font-display text-sm font-semibold leading-snug text-text">
                {stop.title}
              </p>
              <p className="mt-0.5 font-mono text-[0.65rem] leading-snug text-muted">
                {stop.detail}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
