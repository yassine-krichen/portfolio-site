'use client';

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import Image from 'next/image';
import { useId, useRef, useState } from 'react';

import type { ClientDesign, LayoutBlock } from '@/content/client-design';
import type { ClientDelivery } from '@/content/site';
import { EASE_OUT } from '@/lib/motion';

const FRAME_W = 1568;
const FRAME_H = 772;
const STAGES = ['wireframe', 'prototype', 'final'] as const;
type Stage = 0 | 1 | 2;

/** The shared mark for paid client work: a hexagon stamp, like the cursor. */
export function FreelanceMark({ className = '' }: { className?: string }) {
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

/** The layout as a blueprint: blocks only, in the site's own accent. */
export function ClientWireframe({ design, className = '' }: { design: ClientDesign; className?: string }) {
  const gridId = useId();
  return (
    <svg viewBox={`0 0 ${FRAME_W} ${FRAME_H}`} className={className} aria-hidden>
      <defs>
        <pattern id={gridId} width="56" height="56" patternUnits="userSpaceOnUse">
          <path d="M56 0H0V56" fill="none" stroke="var(--color-hairline)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={FRAME_W} height={FRAME_H} fill="var(--color-surface-2)" />
      <rect width={FRAME_W} height={FRAME_H} fill={`url(#${gridId})`} />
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

/** The same blocks filled with the project's palette and gradient. */
function ClientPrototype({ design }: { design: ClientDesign }) {
  const id = useId();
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

/** A minimal browser frame around a preview. */
export function BrowserFrame({
  host,
  status,
  children,
}: {
  host: string;
  status?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <span className="flex items-center gap-1.5 border-b border-hairline px-3 py-2">
        {[0, 1, 2].map((dot) => (
          <span key={dot} aria-hidden className="h-1.5 w-1.5 bg-hairline" />
        ))}
        <span className="ml-2 truncate font-mono text-[0.62rem] text-muted">{host}</span>
        {status && <span className="ml-auto font-mono text-[0.62rem] text-accent">{status}</span>}
      </span>
      <span className="relative block aspect-[1568/772] overflow-hidden">{children}</span>
    </>
  );
}

/**
 * A delivery told as its build: wireframe → prototype → shipped site.
 * Scrolling advances the stages; the tabs or a click on the frame pin one.
 */
export function ClientBuildStages({ client, design }: { client: ClientDelivery; design: ClientDesign }) {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [scrollStage, setScrollStage] = useState<Stage>(0);
  const [pinnedStage, setPinnedStage] = useState<Stage | null>(null);
  const stage: Stage = reduceMotion ? (pinnedStage ?? 2) : (pinnedStage ?? scrollStage);
  const live = client.links.find((link) => link.kind === 'live');

  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start 95%', 'end 30%'] });
  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setScrollStage(value < 0.34 ? 0 : value < 0.67 ? 1 : 2);
  });

  const onFrameClick = () => {
    if (stage < 2) setPinnedStage((stage + 1) as Stage);
    else if (live) window.open(live.href, '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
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
          <BrowserFrame host={client.host} status={STAGES[stage]}>
            <ClientWireframe design={design} className="absolute inset-0 h-full w-full" />
            <motion.span
              className="absolute inset-0 block"
              initial={false}
              animate={{ opacity: stage >= 1 ? 1 : 0, scale: stage >= 1 ? 1 : 0.985 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
            >
              <ClientPrototype design={design} />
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
                sizes="(min-width: 1024px) 70vw, 100vw"
                className="object-cover object-top"
              />
            </motion.span>
          </BrowserFrame>
        </button>

        <AnimatePresence>
          {design.inset && stage === 2 && (
            <motion.div
              key="inset"
              initial={{ opacity: 0, y: 40, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: -2 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.35 }}
              className="pointer-events-none absolute -right-6 -bottom-12 hidden w-[30%] border border-hairline shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] md:block"
            >
              <Image
                src={design.inset.src}
                alt={design.inset.alt}
                width={560}
                height={523}
                sizes="25vw"
                className="h-auto w-full"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
