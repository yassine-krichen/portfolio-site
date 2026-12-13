import Link from 'next/link';

import { Container } from './container';

const navItems = [
  { label: 'work', href: '/#work', hideOnMobile: false },
  { label: 'experience', href: '/#experience', hideOnMobile: false },
  { label: 'about', href: '/#about', hideOnMobile: true },
  { label: 'credentials', href: '/#credentials', hideOnMobile: true },
  { label: 'services', href: '/#services', hideOnMobile: true },
  { label: 'contact', href: '/#contact', hideOnMobile: false },
];

/** Thin persistent bar: wordmark plus the four jumps a visitor actually needs. */
export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-hairline/70 bg-bg/80 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-accent-ink"
      >
        Skip to content
      </a>
      <Container className="flex h-14 items-center justify-between">
        <Link
          href="/#top"
          aria-label="Yassine Krichen, back to top"
          className="font-mono text-sm font-medium tracking-widest text-text"
        >
          YK<span className="text-accent">.</span>
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-5 sm:gap-7">
            {navItems.map((item) => (
              <li
                key={item.href}
                className={item.hideOnMobile ? 'hidden sm:block' : undefined}
              >
                <Link
                  href={item.href}
                  className="font-mono text-[0.7rem] tracking-wider text-muted uppercase transition-colors hover:text-accent sm:text-xs sm:tracking-widest"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
