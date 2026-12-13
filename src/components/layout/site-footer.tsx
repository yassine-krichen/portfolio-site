import { Container } from './container';
import { site } from '@/content/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline py-8">
      <Container className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <span className="font-mono text-xs tracking-widest text-muted">
          {site.name} © {new Date().getFullYear()}
        </span>
        <span className="font-mono text-xs tracking-widest text-muted">
          Built with Next.js, remote and async-first.{' '}
          <a
            href={site.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text underline decoration-hairline underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            Source of this site
          </a>
        </span>
      </Container>
    </footer>
  );
}
