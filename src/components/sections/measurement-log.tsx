'use client';

import { motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';

import { ProjectMark } from '@/components/ui/project-mark';
import { EASE_OUT } from '@/lib/motion';
import { site } from '@/content/site';

/**
 * Index of every case study's headline number as an eval log. It says
 * "measured" by showing the measurements instead of decorating around them.
 */
export function MeasurementLog() {
  const reduceMotion = useReducedMotion();
  const rows = site.caseStudies;

  return (
    <div className="border border-hairline bg-surface/80 backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
        <span className="font-mono text-[0.65rem] tracking-widest text-muted uppercase">
          ~/measurements
        </span>
        <span className="font-mono text-[0.65rem] text-muted">
          {rows.length} projects · every number has a README
        </span>
      </div>
      <ul className="divide-y divide-hairline">
        {rows.map((study, i) => (
          <motion.li
            key={study.slug}
            initial={reduceMotion ? false : { opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.2 + i * 0.07 }}
          >
            <Link
              href={`/work/${study.slug}`}
              className="group grid grid-cols-[1.25rem_1fr_auto] items-center gap-4 px-5 py-3 transition-colors hover:bg-surface-2"
            >
              <ProjectMark slug={study.slug} className="h-5 w-5" />
              <span className="min-w-0">
                <span className="block font-mono text-xs text-text transition-colors group-hover:text-accent">
                  {study.name}
                </span>
                <span className="block truncate font-mono text-[0.65rem] text-muted">
                  {study.headline.label}
                </span>
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-text">
                {study.headline.figure}
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>
      <div className="flex items-center gap-2 border-t border-hairline px-5 py-3 font-mono text-[0.65rem] text-muted">
        <span className="text-accent">$</span>
        <span>open a row for the method and its limits</span>
        {!reduceMotion && (
          <span aria-hidden className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-accent" />
        )}
      </div>
    </div>
  );
}
