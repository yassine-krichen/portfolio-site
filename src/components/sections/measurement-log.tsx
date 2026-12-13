'use client';

import { motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';

import { MetricIcon } from '@/components/ui/metric-icon';
import { ProjectMark } from '@/components/ui/project-mark';
import { projectColor } from '@/content/project-identity';
import { EASE_OUT } from '@/lib/motion';
import { site } from '@/content/site';

/**
 * Every case study's headline number in one horizontal strip: the fastest
 * way to see what was measured before reading any project.
 */
export function MeasurementLog() {
  const reduceMotion = useReducedMotion();

  return (
    <ul className="grid grid-cols-2 gap-px border border-hairline bg-hairline sm:grid-cols-4 lg:grid-cols-7">
      {site.caseStudies.map((study, i) => (
        <motion.li
          key={study.slug}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.5, ease: EASE_OUT, delay: i * 0.06 }}
          className="bg-surface"
        >
          <Link
            href={`/work/${study.slug}`}
            data-cursor="open"
            className="group flex h-full flex-col gap-3 p-4 transition-colors hover:bg-surface-2"
          >
            <span className="flex items-center justify-between">
              <ProjectMark slug={study.slug} className="h-5 w-5" />
              <span
                aria-hidden
                className="h-1 w-4 opacity-0 transition-opacity group-hover:opacity-100"
                style={{ background: projectColor(study.slug) }}
              />
            </span>
            <span className="flex items-center gap-2 whitespace-nowrap font-display text-lg font-bold tracking-tight text-text">
              <MetricIcon
                figure={study.headline.figure}
                label={study.headline.label}
                className="h-3.5 w-3.5 shrink-0"
                color={projectColor(study.slug)}
              />
              {study.headline.figure}
            </span>
            <span className="mt-auto">
              <span className="block font-mono text-[0.7rem] text-text">{study.name}</span>
              <span className="mt-0.5 line-clamp-2 block font-mono text-[0.62rem] leading-snug text-muted">
                {study.headline.label}
              </span>
            </span>
          </Link>
        </motion.li>
      ))}
    </ul>
  );
}
