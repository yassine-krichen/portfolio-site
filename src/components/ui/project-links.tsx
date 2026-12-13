import type { ProjectLink } from '@/content/site';

type ProjectLinksProps = {
  /** used in the accessible name so several rows' "code" links stay distinguishable */
  name: string;
  links: ProjectLink[];
  className?: string;
};

const base =
  'relative z-10 inline-flex min-h-9 items-center gap-2 border px-3 font-mono text-xs transition-colors';

/**
 * "code" = a GitHub repository, "live" = a running deployment. The two read
 * differently on purpose: live carries the amber status square, code stays
 * neutral until hovered.
 */
export function ProjectLinks({ name, links, className = '' }: ProjectLinksProps) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {links.map((link) => {
        const isLive = link.kind === 'live';
        const suffix = link.label ? ` ${link.label}` : '';
        return (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor={isLive ? 'open live ↗' : 'view source'}
              aria-label={`${name}: ${link.label ?? ''} ${
                isLive ? 'live site' : 'source code on GitHub'
              } (opens in a new tab)`.replace(/\s+/g, ' ')}
              className={
                isLive
                  ? `${base} border-accent/60 text-accent hover:bg-accent hover:text-accent-ink`
                  : `${base} border-hairline text-text hover:border-accent hover:text-accent`
              }
            >
              {isLive ? (
                <span aria-hidden className="h-1.5 w-1.5 bg-current" />
              ) : (
                <span aria-hidden className="text-muted">
                  {'</>'}
                </span>
              )}
              <span>
                {isLive ? 'live' : 'code'}
                {suffix && <span className="text-muted">{suffix}</span>}
              </span>
              <span aria-hidden>↗</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
