import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Container } from '@/components/layout/container';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { ArchitectureDiagram } from '@/components/ui/architecture-diagram';
import { FlowDiagram } from '@/components/ui/flow-diagram';
import { MetricIcon } from '@/components/ui/metric-icon';
import { ProjectCover } from '@/components/ui/project-cover';
import { ProjectLinks } from '@/components/ui/project-links';
import { ScrollProgress } from '@/components/ui/scroll-progress';
import { Reveal } from '@/components/ui/reveal';
import { SectionLabel } from '@/components/ui/section-label';
import { projectArchitecture } from '@/content/project-architecture';
import { projectFlows } from '@/content/project-flows';
import { projectColor } from '@/content/project-identity';
import { getCaseStudy, site } from '@/content/site';
import { TechTag } from '@/components/ui/tech-tag';

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

// Only the slugs in site.ts exist; anything else is a 404, not a runtime render.
export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return site.caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const title = `${study.name}: case study`;
  const description = `${study.tagline} ${study.headline.figure} ${study.headline.label}.`;
  return {
    title,
    description,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: { title, description, url: `/work/${study.slug}`, type: 'article' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal variant="fade-up">
      <section className="border-t border-hairline pt-8">
        <h2>
          <SectionLabel>{label}</SectionLabel>
        </h2>
        <div className="mt-6">{children}</div>
      </section>
    </Reveal>
  );
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const flow = projectFlows[study.slug];
  const color = projectColor(study.slug);
  const architecture = projectArchitecture[study.slug] ?? [];
  const index = site.caseStudies.findIndex((item) => item.slug === slug);
  const count = site.caseStudies.length;
  const previous = site.caseStudies[(index - 1 + count) % count];
  const next = site.caseStudies[(index + 1) % count];

  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main id="main" className="pt-14">
        <article>
          <header className="border-b border-hairline py-20 md:py-28">
            <Container className="grid items-end gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
              <Link
                href="/#work"
                className="font-mono text-xs tracking-widest text-muted uppercase transition-colors hover:text-accent"
              >
                <span aria-hidden>←</span> ~/work
              </Link>

              <p className="mt-10 flex items-center gap-3 font-mono text-xs tracking-widest text-muted uppercase">
                <span>{study.kind}</span>
                <span aria-hidden className="h-3 w-px bg-hairline" />
                <span>{study.period}</span>
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.5rem,8vw,5.5rem)] font-bold leading-[0.98] tracking-tight text-text">
                {study.name}
              </h1>
              <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-muted md:text-xl">
                {study.tagline}
              </p>
              <ProjectLinks
                name={study.name}
                links={study.links}
                className="mt-8"
              />
              </div>
              <Reveal variant="fade" className="lg:col-span-5">
                <ProjectCover study={study} />
              </Reveal>
            </Container>
          </header>

          {flow && (
            <section
              aria-labelledby="flow-heading"
              className="border-b border-hairline py-16 md:py-20"
            >
              <Container>
                <h2 id="flow-heading">
                  <SectionLabel>./how-it-works</SectionLabel>
                </h2>
                <div className="mt-10">
                  <FlowDiagram steps={flow} color={color} />
                </div>
                {flow.some((step) => step.gate) && (
                <p className="mt-8 font-mono text-[0.7rem] text-muted">
                  <span aria-hidden className="mr-2 inline-block h-2 w-2 align-middle" style={{ background: color }} />
                  filled step = a human or a hard guard decides
                </p>
                )}
              </Container>
            </section>
          )}

          {architecture.length > 0 && (
            <section
              aria-labelledby="architecture-heading"
              className="border-b border-hairline py-16 md:py-20"
            >
              <Container>
                <h2 id="architecture-heading">
                  <SectionLabel>./architecture</SectionLabel>
                </h2>
                <div className="mt-10 grid gap-8">
                  {architecture.map((diagram) => (
                    <Reveal key={diagram.title} variant="fade-up">
                      <ArchitectureDiagram
                        title={diagram.title}
                        source={diagram.source}
                        color={color}
                      />
                    </Reveal>
                  ))}
                </div>
              </Container>
            </section>
          )}

          <Container className="grid gap-14 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
            <aside className="lg:col-span-4">
              <div className="space-y-10 lg:sticky lg:top-24">
                <div>
                  <h2>
                    <SectionLabel>./context</SectionLabel>
                  </h2>
                  <p className="mt-5 font-body text-base leading-relaxed text-muted">
                    {study.context}
                  </p>
                </div>
                <div>
                  <h2>
                    <SectionLabel>./stack</SectionLabel>
                  </h2>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {study.stack.map((tag) => (
                      <TechTag key={tag} name={tag} />
                    ))}
                  </ul>
                </div>
              </div>
            </aside>

            <div className="space-y-14 lg:col-span-8">
              <Block label="./problem">
                <p className="max-w-2xl font-body text-lg leading-relaxed text-text">
                  {study.problem}
                </p>
              </Block>

              <Block label="./built">
                <ul className="max-w-2xl space-y-4">
                  {study.built.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 font-body text-base leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.6rem] h-1 w-3 shrink-0 bg-accent"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </Block>

              <Block label="./result">
                <dl className="grid gap-px border border-hairline bg-hairline sm:grid-cols-2 sm:[&>div:last-child:nth-child(odd)]:col-span-2">
                  {study.results.map((metric) => (
                    <div
                      key={metric.label}
                      className="relative flex flex-col-reverse justify-end overflow-hidden bg-surface p-6"
                    >
                      <MetricIcon
                        figure={metric.figure}
                        label={metric.label}
                        className="absolute -right-4 -bottom-4 h-28 w-28 opacity-[0.08]"
                        color={color}
                      />
                      <dt className="mt-3 font-mono text-xs leading-relaxed text-muted">
                        {metric.label}
                      </dt>
                      <dd className="flex items-center gap-3 font-display text-3xl font-bold tracking-tight text-text md:text-4xl">
                        <MetricIcon figure={metric.figure} label={metric.label} className="h-6 w-6 shrink-0" color={color} />
                        {metric.figure}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Block>

              <Block label="./limits">
                <ul className="max-w-2xl space-y-4">
                  {study.limits.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 font-body text-base leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.6rem] h-1 w-3 shrink-0 bg-hairline"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </Block>
            </div>
          </Container>

          <nav
            aria-label="More case studies"
            className="border-t border-hairline"
          >
            <Container className="grid sm:grid-cols-2">
              {[
                { label: 'previous', item: previous },
                { label: 'next', item: next },
              ].map(({ label, item }) => (
                <Link
                  key={label}
                  href={`/work/${item.slug}`}
                  className="group py-8 transition-colors hover:bg-surface sm:px-6 sm:first:pl-0 sm:last:pr-0 sm:last:text-right"
                >
                  <span className="font-mono text-xs tracking-widest text-muted uppercase">
                    {label}
                  </span>
                  <span className="mt-2 block font-display text-xl font-semibold tracking-tight text-text transition-colors group-hover:text-accent">
                    {item.name}
                  </span>
                </Link>
              ))}
            </Container>
          </nav>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
