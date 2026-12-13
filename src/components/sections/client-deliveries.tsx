'use client';

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import Image from 'next/image';
import { useRef, useState } from 'react';

import { ProjectLinks } from '@/components/ui/project-links';
import { TechTag } from '@/components/ui/tech-tag';
import { clientDesign, type ClientDesign, type LayoutBlock } from '@/content/client-design';
import { site, type ClientDelivery } from '@/content/site';
import { clientFontVariables } from '@/lib/client-fonts';
import { EASE_OUT } from '@/lib/motion';

const FRAME_W = 1568;
const FRAME_H = 772;
const STAGES = ['wireframe', 'prototype', 'final'] as const;
type Stage = 0 | 1 | 2;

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

type ShapeStyle = {
  fill?: string;
  fillOpacity?: number;
  stroke?: string;
  strokeOpacity?: number;
  strokeWidth?: number;
  strokeDasharray?: string;
};

function BlockShape({ block, style }: { block: LayoutBlock; style: ShapeStyle }) {
  const { kind, x, y, w, h } = block;
  if (kind === 'circle') {
    return <ellipse cx={x + w / 2} cy={y + h / 2} rx={w / 2} ry={h / 2} {...style} />;
  }
  const radius = kind === 'button' ? Math.min(8, h / 2) : kind === 'panel' && w < 1500 ? 10 : 0;
  return <rect x={x} y={y} width={w} height={h} rx={radius} {...style} />;
}

/** Stage 1: the layout as a blueprint, blocks only. */
function Wireframe({ design }: { design: ClientDesign }) {
  return (
    <svg viewBox={`0 0 ${FRAME_W} ${FRAME_H}`} className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <pattern id="wf-grid" width="56" height="56" patternUnits="userSpaceOnUse">
          <path d="M56 0H0V56" fill="none" stroke="var(--color-hairline)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={FRAME_W} height={FRAME_H} fill="var(--color-surface-2)" />
      <rect width={FRAME_W} height={FRAME_H} fill="url(#wf-grid)" />
      {design.blocks.map((block, i) => {
        const isCopy = block.kind === 'text' || block.kind === 'heading';
        return (
          <g key={i}>
            <BlockShape
              block={block}
              style={{
                fill: isCopy ? 'var(--color-muted)' : 'none',
                fillOpacity: block.kind === 'heading' ? 0.45 : 0.22,
                stroke: 'var(--color-accent)',
                strokeOpacity: isCopy ? 0 : 0.7,
                strokeWidth: 2,
                strokeDasharray: block.kind === 'panel' ? '8 6' : undefined,
              }}
            />
            {block.kind === 'image' && (
              <path
                d={`M${block.x} ${block.y}L${block.x + block.w} ${block.y + block.h}M${block.x + block.w} ${block.y}L${block.x} ${block.y + block.h}`}
                stroke="var(--color-accent)"
                strokeOpacity="0.35"
                strokeWidth="2"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Stage 2: the same blocks filled with the project's palette and gradient. */
function Prototype({ design, id }: { design: ClientDesign; id: string }) {
  const [a, b, c] = design.gradient.stops;
  return (
    <svg viewBox={`0 0 ${FRAME_W} ${FRAME_H}`} className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${id}-img`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} stopOpacity="0.35" />
          <stop offset="0.55" stopColor={b} stopOpacity="0.18" />
          <stop offset="1" stopColor={c} stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor={b} stopOpacity="0.28" />
          <stop offset="1" stopColor={design.canvas} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={FRAME_W} height={FRAME_H} fill={design.canvas} />
      {design.blocks.map((block, i) =>
        block.fill === 'gradient' ? (
          <g key={i}>
            <BlockShape block={block} style={{ fill: design.canvas }} />
            <BlockShape block={block} style={{ fill: `url(#${id}-img)` }} />
            <BlockShape block={block} style={{ fill: `url(#${id}-glow)` }} />
          </g>
        ) : (
          <BlockShape
            key={i}
            block={block}
            style={{
              fill: block.outline ? 'none' : block.fill,
              stroke: block.outline ? block.fill : block.kind === 'panel' ? 'rgba(0,0,0,0.06)' : 'none',
              strokeWidth: block.outline ? 3 : 1,
            }}
          />
        )
      )}
    </svg>
  );
}

function DesignSheet({ client, design }: { client: ClientDelivery; design: ClientDesign }) {
  return (
    <div className="flex flex-col">
      <p className="flex items-center gap-2 font-mono text-[0.65rem] tracking-widest text-muted uppercase">
        <FreelanceMark className="h-3.5 w-3.5" />
        {client.client}
      </p>
      <h4 className="mt-3 font-display text-2xl font-semibold tracking-tight text-text md:text-3xl">
        {client.name}
      </h4>
      <p className="mt-3 font-body text-sm leading-relaxed text-muted">{client.description}</p>

      <dl className="mt-8 space-y-6 border-t border-hairline pt-6">
        <div>
          <dt className="font-mono text-[0.62rem] tracking-widest text-muted uppercase">palette</dt>
          <dd className="mt-3 flex flex-wrap gap-2">
            {design.palette.map((swatch) => (
              <span key={swatch.hex} className="flex flex-col gap-1.5" title={swatch.name}>
                <span className="h-9 w-9 border border-hairline" style={{ background: swatch.hex }} />
                <span className="font-mono text-[0.55rem] text-muted">{swatch.hex}</span>
              </span>
            ))}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[0.62rem] tracking-widest text-muted uppercase">type</dt>
          <dd className="mt-3 flex items-center gap-5">
            <span
              aria-hidden
              className="text-5xl leading-none font-bold text-text"
              style={{ fontFamily: design.type.displayFamily }}
            >
              Aa
            </span>
            <span className="space-y-1 font-mono text-[0.65rem] text-muted">
              <span className="block">
                <span className="text-text" style={{ fontFamily: design.type.displayFamily }}>
                  {design.type.display}
                </span>{' '}
                · display
              </span>
              <span className="block">
                <span className="text-text" style={{ fontFamily: design.type.bodyFamily }}>
                  {design.type.body}
                </span>{' '}
                · body
              </span>
            </span>
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[0.62rem] tracking-widest text-muted uppercase">
            gradient · {design.gradient.label}
          </dt>
          <dd className="mt-3 h-3 border border-hairline" style={{ background: design.gradient.css }} />
        </div>
      </dl>

      <ul className="mt-8 flex flex-wrap gap-2">
        {client.stack.map((tag) => (
          <TechTag key={tag} name={tag} />
        ))}
      </ul>
      <ProjectLinks name={client.name} links={client.links} className="mt-6" />
    </div>
  );
}

/**
 * One delivery, told as its build: wireframe → prototype → shipped site.
 * Scrolling advances the stages; the tabs or a click on the frame pin one.
 */
function ClientShowcase({ client, index }: { client: ClientDelivery; index: number }) {
  const design = clientDesign[client.name];
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [scrollStage, setScrollStage] = useState<Stage>(0);
  const [pinnedStage, setPinnedStage] = useState<Stage | null>(null);
  const stage: Stage = reduceMotion ? (pinnedStage ?? 2) : (pinnedStage ?? scrollStage);
  const live = client.links.find((link) => link.kind === 'live');
  const id = `client-${index}`;

  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start 95%', 'end 30%'] });
  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setScrollStage(value < 0.34 ? 0 : value < 0.67 ? 1 : 2);
  });

  const onFrameClick = () => {
    if (stage < 2) setPinnedStage((stage + 1) as Stage);
    else if (live) window.open(live.href, '_blank', 'noopener,noreferrer');
  };

  const flip = index % 2 === 1;

  return (
    <motion.li
      initial={reduceMotion ? false : { opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease: EASE_OUT }}
      className="grid gap-10 border-t border-hairline pt-12 lg:grid-cols-12 lg:gap-12"
    >
      <div className={`lg:col-span-8 ${flip ? 'lg:order-last' : ''}`}>
        <div className="mb-4 flex items-center justify-between gap-4">
          <div role="group" aria-label={`${client.name} build stages`} className="flex gap-1">
            {STAGES.map((label, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={stage === i}
                onClick={() => setPinnedStage(i as Stage)}
                className={`border px-3 py-1.5 font-mono text-[0.65rem] tracking-wider uppercase transition-colors ${
                  stage === i
                    ? 'border-accent bg-accent text-accent-ink'
                    : 'border-hairline text-muted hover:border-muted hover:text-text'
                }`}
              >
                0{i + 1} {label}
              </button>
            ))}
          </div>
          <span className="hidden font-mono text-[0.62rem] text-muted sm:block">
            {pinnedStage === null ? 'scroll to build it' : 'click the frame to advance'}
          </span>
        </div>

        <div ref={stageRef} className="relative">
          <button
            type="button"
            onClick={onFrameClick}
            data-cursor={stage < 2 ? `next: ${STAGES[stage + 1]}` : 'visit site ↗'}
            aria-label={
              stage < 2
                ? `Show the ${STAGES[stage + 1]} of ${client.name}`
                : `Open the ${client.name} live site in a new tab`
            }
            className="block w-full border border-hairline bg-surface text-left"
          >
            <span className="flex items-center gap-1.5 border-b border-hairline px-3 py-2">
              {[0, 1, 2].map((dot) => (
                <span key={dot} aria-hidden className="h-1.5 w-1.5 bg-hairline" />
              ))}
              <span className="ml-2 truncate font-mono text-[0.62rem] text-muted">{client.host}</span>
              <span className="ml-auto font-mono text-[0.62rem] text-accent">{STAGES[stage]}</span>
            </span>
            <span className="relative block aspect-[1568/772] overflow-hidden">
              <Wireframe design={design} />
              <motion.span
                className="absolute inset-0 block"
                initial={false}
                animate={{ opacity: stage >= 1 ? 1 : 0, scale: stage >= 1 ? 1 : 0.985 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
              >
                <Prototype design={design} id={id} />
              </motion.span>
              <motion.span
                className="absolute inset-0 block"
                initial={false}
                animate={{ clipPath: stage === 2 ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
                transition={{ duration: 0.9, ease: EASE_OUT }}
              >
                <Image
                  src={client.shot}
                  alt={`Screenshot of the shipped ${client.name}`}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover object-top"
                />
              </motion.span>
            </span>
          </button>

          <AnimatePresence>
            {design.inset && stage === 2 && (
              <motion.div
                key="inset"
                initial={{ opacity: 0, y: 40, rotate: 2 }}
                animate={{ opacity: 1, y: 0, rotate: -2 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.35 }}
                className={`pointer-events-none absolute -bottom-10 hidden w-[34%] border border-hairline shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] md:block ${
                  flip ? '-left-6' : '-right-6'
                }`}
              >
                <Image
                  src={design.inset.src}
                  alt={design.inset.alt}
                  width={560}
                  height={523}
                  sizes="20vw"
                  className="h-auto w-full"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="lg:col-span-4">
        <DesignSheet client={client} design={design} />
      </div>
    </motion.li>
  );
}

/**
 * Client work, told differently from the case studies: each delivery is
 * shown being built, from layout blocks to palette to the shipped site.
 */
export function ClientDeliveries() {
  return (
    <div className={`mt-24 ${clientFontVariables}`}>
      <div className="flex flex-wrap items-end justify-between gap-6 pb-10">
        <div className="flex items-center gap-4">
          <FreelanceMark className="h-10 w-10" />
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-text md:text-3xl">
              Client deliveries
            </h3>
            <p className="mt-1 font-mono text-xs text-muted">
              Paid freelance work, from wireframe to the live site.
            </p>
          </div>
        </div>
        <p className="font-mono text-xs tracking-widest text-muted uppercase">
          {site.clientDeliveries.length} shipped · freelance
        </p>
      </div>

      <ul className="space-y-16">
        {site.clientDeliveries.map((client, i) => (
          <ClientShowcase key={client.name} client={client} index={i} />
        ))}
      </ul>
    </div>
  );
}
