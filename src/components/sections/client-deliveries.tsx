'use client';

import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';

import { ProjectLinks } from '@/components/ui/project-links';
import { TechTag } from '@/components/ui/tech-tag';
import { EASE_OUT } from '@/lib/motion';
import { site } from '@/content/site';

/** The shared mark for paid client work: a hexagon stamp, like the cursor. */
function FreelanceMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={className}>
      <polygon
        points="20,2 36,11 36,29 20,38 4,29 4,11"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="2"
      />
      <path d="M13 21l5 5 9-11" fill="none" stroke="var(--color-accent)" strokeWidth="2.5" />
    </svg>
  );
}

/**
 * Client work, deliberately not another list of rows: browser-framed
 * screenshots of the live sites, tilting up into place one after another.
 */
export function ClientDeliveries() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="mt-24">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-hairline pb-6">
        <div className="flex items-center gap-4">
          <FreelanceMark className="h-10 w-10" />
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-text md:text-3xl">
              Client deliveries
            </h3>
            <p className="mt-1 font-mono text-xs text-muted">
              Paid freelance work, shipped and live for small businesses.
            </p>
          </div>
        </div>
        <p className="font-mono text-xs tracking-widest text-muted uppercase">
          {site.clientDeliveries.length} shipped · freelance
        </p>
      </div>

      <ul className="mt-10 grid gap-8 [perspective:1400px] md:grid-cols-2 lg:grid-cols-3">
        {site.clientDeliveries.map((client, i) => {
          const live = client.links.find((link) => link.kind === 'live');
          return (
            <motion.li
              key={client.name}
              initial={reduceMotion ? false : { opacity: 0, rotateX: 18, y: 60 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.9, ease: EASE_OUT, delay: i * 0.14 }}
              className="group flex flex-col border border-hairline bg-surface transition-colors duration-300 hover:border-muted"
            >
              <a
                href={live?.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="visit site ↗"
                aria-label={`${client.name}: open the live site (opens in a new tab)`}
                className="block"
              >
                <div className="flex items-center gap-1.5 border-b border-hairline px-3 py-2">
                  {[0, 1, 2].map((dot) => (
                    <span key={dot} aria-hidden className="h-1.5 w-1.5 bg-hairline" />
                  ))}
                  <span className="ml-2 truncate font-mono text-[0.62rem] text-muted">
                    {client.host}
                  </span>
                </div>
                <div className="relative aspect-[16/9] overflow-hidden bg-surface-2">
                  <Image
                    src={client.shot}
                    alt={`Screenshot of ${client.name}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </a>
              <div className="flex flex-1 flex-col p-6">
                <p className="flex items-center gap-2 font-mono text-[0.65rem] tracking-widest text-muted uppercase">
                  <FreelanceMark className="h-3.5 w-3.5" />
                  {client.client}
                </p>
                <h4 className="mt-3 font-display text-xl font-semibold tracking-tight text-text transition-colors group-hover:text-accent">
                  {client.name}
                </h4>
                <p className="mt-3 font-body text-sm leading-relaxed text-muted">
                  {client.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {client.stack.map((tag) => (
                    <TechTag key={tag} name={tag} />
                  ))}
                </ul>
                <ProjectLinks name={client.name} links={client.links} className="mt-auto pt-6" />
              </div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
