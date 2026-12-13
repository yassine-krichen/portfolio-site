import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { ProjectLinks } from '@/components/ui/project-links';
import { ProjectMark } from '@/components/ui/project-mark';
import { Reveal } from '@/components/ui/reveal';
import { SectionLabel } from '@/components/ui/section-label';
import { MeasurementLog } from './measurement-log';
import { site } from '@/content/site';

const tagClass =
  'border border-hairline px-2.5 py-1 font-mono text-xs text-muted';

/** Home-page index of case studies, plus the lighter client-delivery list. */
export function Work() {
  return (
    <section id="work" className="border-b border-hairline py-28 md:py-36">
      <Container>
        <Reveal variant="fade">
          <SectionLabel>~/work</SectionLabel>
        </Reveal>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
        <Reveal variant="fade-up" delay={0.08}>
          <h2 className="mt-8 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-text md:text-5xl">
            Selected work, with the numbers and their limits.
          </h2>
        </Reveal>
        <Reveal variant="fade-up" delay={0.14}>
          <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-muted">
            {site.caseStudies.length} case studies. Each one states the problem,
            what I built, what was measured and where the measurement stops
            holding.
          </p>
        </Reveal>
        </div>
        <Reveal variant="fade-up" delay={0.2} className="lg:col-span-5">
          <MeasurementLog />
        </Reveal>
        </div>

        <ul className="mt-16 border-t border-hairline">
          {site.caseStudies.map((study) => (
            <li
              key={study.slug}
              className="group border-b border-hairline transition-colors duration-300 hover:bg-surface"
            >
              <Reveal variant="fade-up">
                <article className="relative grid gap-6 px-5 py-8 md:px-8 lg:grid-cols-12 lg:items-start lg:gap-8 lg:py-10">
                  <div className="lg:col-span-5">
                    <p className="flex items-center gap-3 font-mono text-[0.7rem] tracking-widest text-muted uppercase">
                      <span>{study.kind}</span>
                      <span aria-hidden className="h-3 w-px bg-hairline" />
                      <span>{study.period}</span>
                    </p>
                    <div className="mt-4 flex items-center gap-4">
                    <ProjectMark
                      slug={study.slug}
                      className="h-9 w-9 shrink-0 transition-transform duration-500 group-hover:rotate-90"
                    />
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-text transition-colors group-hover:text-accent md:text-3xl">
                      <Link
                        href={`/work/${study.slug}`}
                        className="after:absolute after:inset-0 after:content-['']"
                      >
                        {study.name}
                        <span className="sr-only">: read the case study</span>
                      </Link>
                    </h3>
                    </div>
                    <p className="mt-3 max-w-md font-body text-base leading-relaxed text-muted">
                      {study.tagline}
                    </p>
                  </div>

                  <div className="lg:col-span-3">
                    <p className="font-display text-3xl font-bold tracking-tight text-text xl:text-4xl">
                      {study.headline.figure}
                    </p>
                    <p className="mt-2 max-w-[18rem] font-mono text-xs leading-relaxed text-muted">
                      {study.headline.label}
                    </p>
                  </div>

                  <div className="flex flex-col gap-5 lg:col-span-4">
                    <ul className="flex flex-wrap gap-2">
                      {study.stack.slice(0, 5).map((tag) => (
                        <li key={tag} className={tagClass}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <ProjectLinks name={study.name} links={study.links} />
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal variant="fade" delay={0.1}>
          <h3 className="mt-20 font-mono text-xs tracking-widest text-muted uppercase">
            Client deliveries
          </h3>
        </Reveal>
        <ul className="mt-6 border-t border-hairline">
          {site.clientDeliveries.map((client) => (
            <li key={client.name} className="border-b border-hairline">
              <Reveal variant="fade">
                <article className="grid gap-4 px-5 py-7 md:px-8 lg:grid-cols-12 lg:items-start lg:gap-8">
                  <h4 className="font-display text-xl font-semibold tracking-tight text-text lg:col-span-3">
                    {client.name}
                  </h4>
                  <p className="font-body text-base leading-relaxed text-muted lg:col-span-5">
                    {client.description}
                  </p>
                  <div className="flex flex-col gap-4 lg:col-span-4">
                    <ul className="flex flex-wrap gap-2">
                      {client.stack.map((tag) => (
                        <li key={tag} className={tagClass}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <ProjectLinks name={client.name} links={client.links} />
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal variant="fade" delay={0.1}>
          <p className="mt-8 font-mono text-xs tracking-wide text-muted">
            <span aria-hidden className="text-accent">
              ▸
            </span>{' '}
            The repositories are public. Each README says how its numbers were
            measured.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
