import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Container } from '@/components/layout/container';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { ClientBuildStages, FreelanceMark } from '@/components/ui/client-build';
import { ProjectLinks } from '@/components/ui/project-links';
import { Reveal } from '@/components/ui/reveal';
import { ScrollProgress } from '@/components/ui/scroll-progress';
import { SectionLabel } from '@/components/ui/section-label';
import { TechTag } from '@/components/ui/tech-tag';
import { clientDesign } from '@/content/client-design';
import { getClientDelivery, site } from '@/content/site';
import { clientFontVariables } from '@/lib/client-fonts';

type ClientPageProps = {
  params: Promise<{ slug: string }>;
};

// Only the deliveries in site.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return site.clientDeliveries.map((client) => ({ slug: client.slug }));
}

export async function generateMetadata({ params }: ClientPageProps): Promise<Metadata> {
  const { slug } = await params;
  const client = getClientDelivery(slug);
  if (!client) return {};

  const title = `${client.name}: client delivery`;
  const description = client.description;
  return {
    title,
    description,
    alternates: { canonical: `/clients/${client.slug}` },
    openGraph: { title, description, url: `/clients/${client.slug}`, type: 'article' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function ClientPage({ params }: ClientPageProps) {
  const { slug } = await params;
  const client = getClientDelivery(slug);
  if (!client) notFound();

  const design = clientDesign[client.slug];
  const index = site.clientDeliveries.findIndex((item) => item.slug === slug);
  const count = site.clientDeliveries.length;
  const previous = site.clientDeliveries[(index - 1 + count) % count];
  const next = site.clientDeliveries[(index + 1) % count];

  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main id="main" className={`pt-14 ${clientFontVariables}`}>
        <article>
          <header className="border-b border-hairline py-20 md:py-28">
            <Container>
              <Link
                href="/#work"
                className="font-mono text-xs tracking-widest text-muted uppercase transition-colors hover:text-accent"
              >
                <span aria-hidden>←</span> ~/work
              </Link>

              <p className="mt-10 flex items-center gap-3 font-mono text-xs tracking-widest text-muted uppercase">
                <FreelanceMark className="h-4 w-4" />
                <span>Freelance</span>
                <span aria-hidden className="h-3 w-px bg-hairline" />
                <span>{client.client}</span>
                <span aria-hidden className="h-3 w-px bg-hairline" />
                <span>{client.period}</span>
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.5rem,8vw,5.5rem)] font-bold leading-[0.98] tracking-tight text-text">
                {client.name}
              </h1>
              <p className="mt-6 max-w-3xl font-body text-lg leading-relaxed text-muted md:text-xl">
                {client.description}
              </p>
              <ProjectLinks name={client.name} links={client.links} className="mt-8" />
            </Container>
          </header>

          <section aria-labelledby="build-heading" className="border-b border-hairline pt-16 pb-24 md:pt-20">
            <Container>
              <h2 id="build-heading">
                <SectionLabel>./build</SectionLabel>
              </h2>
              <div className="mt-10">
                <ClientBuildStages client={client} design={design} />
              </div>
            </Container>
          </section>

          <section aria-labelledby="design-heading" className="border-b border-hairline py-16 md:py-20">
            <Container>
              <h2 id="design-heading">
                <SectionLabel>./design-system</SectionLabel>
              </h2>

              <Reveal variant="fade-up">
                <ul className="mt-10 grid grid-cols-2 gap-px border border-hairline bg-hairline sm:grid-cols-3 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))]" style={{ '--n': design.palette.length } as React.CSSProperties}>
                  {design.palette.map((swatch) => (
                    <li key={swatch.hex} className="bg-surface">
                      <span className="block h-28 md:h-36" style={{ background: swatch.hex }} />
                      <span className="block p-4">
                        <span className="block font-mono text-xs text-text">{swatch.name}</span>
                        <span className="mt-1 block font-mono text-[0.7rem] text-muted uppercase">{swatch.hex}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <div className="mt-8 grid gap-px border border-hairline bg-hairline md:grid-cols-2">
                <Reveal variant="fade-up" className="bg-surface p-8">
                  <p className="font-mono text-[0.65rem] tracking-widest text-muted uppercase">
                    display · {design.type.display}
                  </p>
                  <p
                    className="mt-6 text-[clamp(2.5rem,6vw,4.5rem)] leading-none font-bold text-text"
                    style={{ fontFamily: design.type.displayFamily }}
                  >
                    Aa Bb 123
                  </p>
                  <p
                    className="mt-6 text-2xl leading-tight font-bold text-text"
                    style={{ fontFamily: design.type.displayFamily }}
                  >
                    {client.name}
                  </p>
                </Reveal>
                <Reveal variant="fade-up" delay={0.1} className="bg-surface p-8">
                  <p className="font-mono text-[0.65rem] tracking-widest text-muted uppercase">
                    body · {design.type.body}
                  </p>
                  <p
                    className="mt-6 text-[clamp(2.5rem,6vw,4.5rem)] leading-none text-text"
                    style={{ fontFamily: design.type.bodyFamily }}
                  >
                    Aa Bb 123
                  </p>
                  <p
                    className="mt-6 text-sm leading-relaxed text-muted"
                    style={{ fontFamily: design.type.bodyFamily }}
                  >
                    {client.brief}
                  </p>
                </Reveal>
              </div>

              <Reveal variant="fade-up" className="mt-8 border border-hairline bg-surface p-8">
                <p className="font-mono text-[0.65rem] tracking-widest text-muted uppercase">
                  gradient · {design.gradient.label}
                </p>
                <div className="mt-6 h-16 border border-hairline" style={{ background: design.gradient.css }} />
              </Reveal>
            </Container>
          </section>

          <Container className="grid gap-14 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
            <aside className="lg:col-span-4">
              <div className="space-y-10 lg:sticky lg:top-24">
                <div>
                  <h2>
                    <SectionLabel>./stack</SectionLabel>
                  </h2>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {client.stack.map((tag) => (
                      <TechTag key={tag} name={tag} />
                    ))}
                  </ul>
                </div>
              </div>
            </aside>

            <div className="space-y-14 lg:col-span-8">
              <Reveal variant="fade-up">
                <section className="border-t border-hairline pt-8">
                  <h2>
                    <SectionLabel>./brief</SectionLabel>
                  </h2>
                  <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-text">
                    {client.brief}
                  </p>
                </section>
              </Reveal>

              <Reveal variant="fade-up">
                <section className="border-t border-hairline pt-8">
                  <h2>
                    <SectionLabel>./shipped</SectionLabel>
                  </h2>
                  <ul className="mt-6 max-w-2xl space-y-4">
                    {client.built.map((item) => (
                      <li key={item} className="flex gap-3 font-body text-base leading-relaxed text-muted">
                        <span aria-hidden className="mt-[0.6rem] h-1 w-3 shrink-0 bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal variant="fade-up">
                <section className="border-t border-hairline pt-8">
                  <h2>
                    <SectionLabel>./within-the-brief</SectionLabel>
                  </h2>
                  <div className="mt-6 max-w-2xl border-l-2 border-accent bg-surface p-6">
                    <p className="font-body text-base leading-relaxed text-text">{client.constraints}</p>
                    <p className="mt-4 font-body text-sm leading-relaxed text-muted">
                      Client work is a negotiation between what is possible and what the
                      budget, the deadline and the client&apos;s own vision allow. This is the
                      version that fit; my personal projects show what I build with a free
                      hand.
                    </p>
                  </div>
                </section>
              </Reveal>
            </div>
          </Container>

          <nav aria-label="More client deliveries" className="border-t border-hairline">
            <Container className="grid sm:grid-cols-2">
              {[
                { label: 'previous', item: previous },
                { label: 'next', item: next },
              ].map(({ label, item }) => (
                <Link
                  key={label}
                  href={`/clients/${item.slug}`}
                  className="group py-8 transition-colors hover:bg-surface sm:px-6 sm:first:pl-0 sm:last:pr-0 sm:last:text-right"
                >
                  <span className="font-mono text-xs tracking-widest text-muted uppercase">{label}</span>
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
