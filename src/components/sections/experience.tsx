import Link from 'next/link';
import type { CSSProperties } from 'react';

import { Container } from '@/components/layout/container';
import { MetricIcon } from '@/components/ui/metric-icon';
import { OrgLogo } from '@/components/ui/org-logo';
import { ProjectLinks } from '@/components/ui/project-links';
import { Reveal } from '@/components/ui/reveal';
import { SectionLabel } from '@/components/ui/section-label';
import { site } from '@/content/site';
import { TechTag } from '@/components/ui/tech-tag';

/** Reverse-chronological timeline; the rail is the only structural ornament. */
export function Experience() {
  return (
    <section id="experience" className="border-b border-hairline py-28 md:py-36">
      <Container>
        <Reveal variant="fade">
          <SectionLabel>~/experience</SectionLabel>
        </Reveal>
        <Reveal variant="fade-up" delay={0.08}>
          <h2 className="mt-8 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-text md:text-5xl">
            Four internships, each with a number attached.
          </h2>
        </Reveal>

        <ol className="mt-16 border-l border-hairline">
          {site.experience.map((job) => (
            <li key={job.company} className="relative pb-16 pl-6 last:pb-0 md:pl-10">
              <span
                aria-hidden
                className="absolute top-[0.45rem] -left-[5px] h-[9px] w-[9px] bg-accent"
              />
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                  <Reveal variant="slide-x" direction={-1} className="lg:col-span-4">
                  <header>
                    <p className="font-mono text-xs tracking-widest text-accent">
                      {job.period}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-text">
                      {job.role}
                    </h3>
                    <div className="mt-3 flex items-center gap-3">
                      <span className="flex gap-1.5">
                        {job.logos.map((logo) => (
                          <OrgLogo key={logo} logo={logo} size="sm" />
                        ))}
                      </span>
                      <p className="font-body text-base text-text">{job.company}</p>
                    </div>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {job.location}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {job.stack.map((tag) => (
                        <TechTag key={tag} name={tag} />
                      ))}
                    </ul>
                  </header>
                  </Reveal>

                  {/* Details land after the role, so the eye reads who, then what. */}
                  <Reveal variant="fade-up" delay={0.25} className="lg:col-span-8">
                  <div>
                    <p className="max-w-2xl font-body text-lg leading-relaxed text-text">
                      {job.summary}
                    </p>

                    <dl
                      className="mt-8 grid grid-cols-2 gap-px border border-hairline bg-hairline sm:grid-cols-[repeat(var(--n),minmax(0,1fr))] [&>div:last-child:nth-child(odd)]:col-span-2 sm:[&>div:last-child:nth-child(odd)]:col-span-1"
                      style={{ '--n': job.highlights.length } as CSSProperties}
                    >
                      {job.highlights.map((item) => (
                        <div key={item.label} className="relative flex flex-col-reverse justify-end overflow-hidden bg-surface p-4">
                          <MetricIcon
                            figure={item.figure}
                            label={item.label}
                            className="absolute -right-2 -bottom-2 h-14 w-14 text-accent opacity-[0.07]"
                          />
                          <dt className="mt-2 font-mono text-[0.7rem] leading-snug text-muted">
                            {item.label}
                          </dt>
                          <dd className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-accent sm:text-2xl">
                            <MetricIcon figure={item.figure} label={item.label} className="h-4 w-4 shrink-0" />
                            {item.figure}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <ul className="mt-8 max-w-2xl space-y-3">
                      {job.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3 font-body text-base leading-relaxed text-muted"
                        >
                          <span
                            aria-hidden
                            className="mt-[0.6rem] h-1 w-3 shrink-0 bg-hairline"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>

                    {(job.caseSlug || job.links) && (
                      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                        {job.caseSlug && (
                          <Link
                            href={`/work/${job.caseSlug}`}
                            data-cursor="read it"
                            className="font-mono text-xs tracking-wide text-text underline decoration-hairline underline-offset-8 transition-colors hover:text-accent hover:decoration-accent"
                          >
                            Read the case study
                          </Link>
                        )}
                        {job.links && (
                          <ProjectLinks
                            name={`${job.company} project`}
                            links={job.links}
                          />
                        )}
                      </div>
                    )}
                  </div>
                  </Reveal>
                </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
