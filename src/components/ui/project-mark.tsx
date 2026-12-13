import { projectColor } from '@/content/project-identity';

/**
 * One geometric mark per project. Two colors only (text + the project's own color), square
 * corners like the rest of the site, and shapes large enough to read at 16 px.
 */

type ProjectMarkProps = {
  slug: string;
  className?: string;
  title?: string;
};

const TEXT = 'var(--color-text)';

function MarkShapes({ slug }: { slug: string }) {
  const ACCENT = projectColor(slug);
  switch (slug) {
    // Two profiles overlapping: the match is the shared square.
    case 'adequia':
      return (
        <>
          <rect x="6" y="6" width="24" height="24" fill="none" stroke={TEXT} strokeWidth="4" />
          <rect x="18" y="18" width="24" height="24" fill="none" stroke={TEXT} strokeWidth="4" />
          <rect x="18" y="18" width="12" height="12" fill={ACCENT} />
        </>
      );
    // A page with a folded corner; the tailored line is the accent.
    case 'resumiq':
      return (
        <>
          <path d="M10 4h20l10 10v30H10z" fill="none" stroke={TEXT} strokeWidth="4" strokeLinejoin="miter" />
          <path d="M30 4v10h10" fill="none" stroke={TEXT} strokeWidth="4" />
          <rect x="16" y="22" width="18" height="4" fill={ACCENT} />
          <rect x="16" y="31" width="12" height="4" fill={TEXT} />
        </>
      );
    // A square scope: the prospect is the off-center target.
    case 'prospectra':
      return (
        <>
          <rect x="6" y="6" width="36" height="36" fill="none" stroke={TEXT} strokeWidth="4" />
          <rect x="22" y="0" width="4" height="12" fill={TEXT} />
          <rect x="22" y="36" width="4" height="12" fill={TEXT} />
          <rect x="0" y="22" width="12" height="4" fill={TEXT} />
          <rect x="36" y="22" width="12" height="4" fill={TEXT} />
          <rect x="18" y="18" width="12" height="12" fill={ACCENT} />
        </>
      );
    // Several voices at different heights, one of them speaking.
    case 'chorus':
      return (
        <>
          <rect x="6" y="18" width="8" height="12" fill={TEXT} />
          <rect x="20" y="6" width="8" height="36" fill={ACCENT} />
          <rect x="34" y="14" width="8" height="20" fill={TEXT} />
        </>
      );
    // A ticket stub with side notches and a resolved check.
    case 'tickit':
      return (
        <>
          <path
            d="M4 10h40v10a4 4 0 0 0 0 8v10H4V28a4 4 0 0 0 0-8z"
            fill="none"
            stroke={TEXT}
            strokeWidth="4"
          />
          <path d="M15 24l6 6 12-12" fill="none" stroke={ACCENT} strokeWidth="4" strokeLinecap="square" />
        </>
      );
    // A 3x3 tile grid with one tile on the fast path.
    case 'cuda-neural-net-kernels':
      return (
        <>
          {[0, 1, 2].flatMap((row) =>
            [0, 1, 2].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={4 + col * 15}
                y={4 + row * 15}
                width="10"
                height="10"
                fill={row === 2 && col === 2 ? ACCENT : TEXT}
              />
            ))
          )}
        </>
      );
    // Three label bars (E, S, G); a row can carry several.
    case 'esg-text-classification':
      return (
        <>
          <rect x="4" y="8" width="18" height="8" fill={ACCENT} />
          <rect x="4" y="20" width="40" height="8" fill={TEXT} />
          <rect x="4" y="32" width="28" height="8" fill={TEXT} />
        </>
      );
    default:
      return <rect x="10" y="10" width="28" height="28" fill={ACCENT} />;
  }
}

export function ProjectMark({ slug, className, title }: ProjectMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <MarkShapes slug={slug} />
    </svg>
  );
}
