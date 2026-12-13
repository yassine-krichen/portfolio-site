'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useRef } from 'react';

import { Container } from '@/components/layout/container';
import { SplitText } from '@/components/ui/split-text';
import { EASE_OUT } from '@/lib/motion';
import { site } from '@/content/site';

import { AsciiPortrait } from '@/components/ui/ascii-portrait';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  // Parallax: the portrait drifts slower than the page and fades out.
  const panelY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const panelOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden border-b border-hairline"
    >
      {/* Portrait sits behind the text on the right and fades into the page. */}
      <motion.div
        style={reduceMotion ? undefined : { y: panelY, opacity: panelOpacity }}
        className="absolute inset-y-0 right-[6vw] hidden w-[min(44vw,74svh)] items-center lg:flex xl:right-[9vw]"
      >
        <div
          className="w-full"
          style={{
            maskImage:
              'radial-gradient(ellipse 50% 50% at 50% 48%, black 38%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 50% 50% at 50% 48%, black 38%, transparent 100%)',
          }}
        >
          <AsciiPortrait />
        </div>
        <p className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[0.65rem] tracking-widest text-muted uppercase">
          ~/portrait.txt · move your cursor over it
        </p>
      </motion.div>

      <Container className="pointer-events-none relative grid items-center gap-16 py-28 lg:grid-cols-12">
        <div className="pointer-events-auto lg:col-span-7">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="mb-8 inline-flex items-center gap-3 border border-hairline bg-surface/60 px-3.5 py-2"
        >
          <span className="relative flex h-2 w-2">
            {!reduceMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping bg-accent opacity-75" />
            )}
            <span className="relative inline-flex h-2 w-2 bg-accent" />
          </span>
          <span className="font-mono text-xs tracking-widest text-muted uppercase">
            {site.availability}
          </span>
        </motion.div>

        <h1 className="max-w-4xl">
          <span className="block font-display text-[clamp(2.75rem,8vw,6.25rem)] font-bold leading-[0.95] tracking-tight text-text">
            {site.name.split(' ').map((word, i) => (
              <span key={word} className="block whitespace-nowrap">
                <SplitText text={word} by="char" delay={i * 0.25} stagger={0.035} />
              </span>
            ))}
          </span>
          <span className="mt-3 block font-display text-[clamp(1.25rem,3.4vw,2.25rem)] font-medium tracking-tight text-accent">
            <SplitText text={site.role} by="word" delay={0.5} stagger={0.06} />
          </span>
        </h1>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.9 }}
          className="mt-8 max-w-xl font-body text-lg text-muted md:text-xl"
        >
          {site.heroLine}
        </motion.p>

        <motion.ul
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT, delay: 1.0 }}
          className="mt-6 flex max-w-2xl flex-wrap gap-x-6 gap-y-2"
        >
          {site.heroFacts.map((fact) => (
            <li
              key={fact}
              className="flex items-center gap-2.5 font-mono text-xs text-muted"
            >
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-accent" />
              {fact}
            </li>
          ))}
        </motion.ul>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT, delay: 1.1 }}
          className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-3 border border-accent bg-accent px-7 py-3.5 font-mono text-sm font-medium tracking-wide text-accent-ink transition-colors hover:bg-transparent hover:text-accent"
          >
            See selected work
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href="#contact"
            className="font-mono text-sm tracking-wide text-text underline decoration-hairline underline-offset-8 transition-colors hover:text-accent hover:decoration-accent"
          >
            Get in touch
          </a>
        </motion.div>
        </div>

      </Container>
    </section>
  );
}
