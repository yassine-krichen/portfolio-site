import { Container } from '@/components/layout/container';
import { Reveal } from '@/components/ui/reveal';
import { SectionLabel } from '@/components/ui/section-label';
import { site } from '@/content/site';

/**
 * Renders nothing until `site.recommendations` has real entries, so an empty
 * array never leaves a heading with no content behind it.
 */
export function Recommendations() {
  const { recommendations } = site;
  if (recommendations.length === 0) return null;

  return (
    <section
      id="recommendations"
      className="border-b border-hairline py-28 md:py-36"
    >
      <Container>
        <Reveal variant="fade">
          <SectionLabel>~/recommendations</SectionLabel>
        </Reveal>
        <Reveal variant="fade-up" delay={0.08}>
          <h2 className="mt-8 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-text md:text-5xl">
            What people I’ve worked with say.
          </h2>
        </Reveal>

        <ul className="mt-16 grid gap-10 md:grid-cols-2">
          {recommendations.map((item) => (
            <li key={`${item.author}-${item.quote.slice(0, 24)}`}>
              <Reveal variant="fade-up">
                <figure className="border-l-2 border-accent pl-6">
                  <blockquote className="font-body text-lg leading-relaxed text-text">
                    {item.quote}
                  </blockquote>
                  <figcaption className="mt-5 font-mono text-xs text-muted">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-text underline decoration-hairline underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        {item.author}
                      </a>
                    ) : (
                      <span className="text-text">{item.author}</span>
                    )}
                    , {item.role}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
