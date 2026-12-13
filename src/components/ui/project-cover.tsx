import type { CaseStudy } from '@/content/site';

import { ProjectMark } from './project-mark';

type ProjectCoverProps = {
  study: CaseStudy;
  className?: string;
};

/**
 * Key art for a case study: the project's mark on a blueprint grid with its
 * headline number. Pure CSS/SVG, so it stays sharp and costs no image bytes.
 */
export function ProjectCover({ study, className = '' }: ProjectCoverProps) {
  return (
    <figure
      className={`relative aspect-[4/3] overflow-hidden border border-hairline bg-surface ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--color-hairline) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          backgroundPosition: '-1px -1px',
        }}
      />
      <div className="absolute left-5 top-4 font-mono text-[0.65rem] tracking-widest text-muted uppercase">
        ~/{study.slug}
      </div>
      <div className="absolute right-5 top-4 font-mono text-[0.65rem] tracking-widest text-muted uppercase">
        {study.kind}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <ProjectMark slug={study.slug} className="h-1/3 w-auto drop-shadow-none" />
      </div>
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 border-t border-hairline bg-bg/80 px-5 py-4 backdrop-blur-sm">
        <span className="font-display text-xl font-bold tracking-tight text-text md:text-2xl">
          {study.headline.figure}
        </span>
        <span className="max-w-[60%] text-right font-mono text-[0.65rem] leading-relaxed text-muted">
          {study.headline.label}
        </span>
      </figcaption>
    </figure>
  );
}
