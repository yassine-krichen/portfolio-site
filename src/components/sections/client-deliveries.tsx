'use client';

import { motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';

import { BrowserFrame, ClientWireframe, FreelanceMark } from '@/components/ui/client-build';
import { TechTag } from '@/components/ui/tech-tag';
import { clientDesign } from '@/content/client-design';
import { site } from '@/content/site';
import { EASE_OUT } from '@/lib/motion';

/**
 * Client work as compact cards: each preview is the site's wireframe, and
 * the card opens a page with the full build, palette and type.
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

      <p className="mt-6 max-w-3xl font-body text-sm leading-relaxed text-muted">
        Client work answers to the client: a fixed budget, a deadline, and their own
        content and taste. These are the best versions I could ship inside those limits,
        and each page says where they shaped the result.
      </p>

      <ul className="mt-10 grid gap-8 [perspective:1400px] md:grid-cols-2 lg:grid-cols-3">
        {site.clientDeliveries.map((client, i) => (
          <motion.li
            key={client.slug}
            initial={reduceMotion ? false : { opacity: 0, rotateX: 18, y: 60 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: i * 0.14 }}
          >
            <Link
              href={`/clients/${client.slug}`}
              data-cursor="see the build"
              className="group flex h-full flex-col border border-hairline bg-surface transition-colors duration-300 hover:border-muted"
            >
              <BrowserFrame host={client.host} status="wireframe">
                <ClientWireframe
                  design={clientDesign[client.slug]}
                  className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </BrowserFrame>
              <span className="flex flex-1 flex-col p-6">
                <span className="flex items-center gap-2 font-mono text-[0.65rem] tracking-widest text-muted uppercase">
                  <FreelanceMark className="h-3.5 w-3.5" />
                  {client.client}
                </span>
                <span className="mt-3 font-display text-xl font-semibold tracking-tight text-text transition-colors group-hover:text-accent">
                  {client.name}
                </span>
                <span className="mt-3 line-clamp-3 font-body text-sm leading-relaxed text-muted">
                  {client.description}
                </span>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {client.stack.map((tag) => (
                    <TechTag key={tag} name={tag} />
                  ))}
                </ul>
                <span className="mt-auto pt-6 font-mono text-xs text-text underline decoration-hairline underline-offset-8 transition-colors group-hover:text-accent group-hover:decoration-accent">
                  See the build <span aria-hidden>→</span>
                </span>
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
