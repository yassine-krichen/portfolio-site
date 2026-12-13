import { Container } from '@/components/layout/container';
import { CareerPath } from '@/components/ui/career-path';
import { Reveal } from '@/components/ui/reveal';
import { OrgLogo } from '@/components/ui/org-logo';
import { SectionLabel } from '@/components/ui/section-label';
import { site } from '@/content/site';

export function About() {
  return (
    <section id="about" className="border-b border-hairline py-28 md:py-36">
      <Container>
        <Reveal variant="fade">
          <SectionLabel>~/about</SectionLabel>
        </Reveal>

        <div className="mt-8 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal variant="clip-left" duration={0.85}>
              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-text md:text-5xl">
                {site.about.heading}
              </h2>
            </Reveal>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <div className="space-y-6">
              {site.about.paragraphs.map((paragraph, i) => (
                <Reveal key={paragraph} variant="fade-up" delay={0.1 + i * 0.12}>
                  <p className="font-body text-lg leading-relaxed text-muted">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20">
          <Reveal variant="fade">
            <h3 className="font-mono text-xs tracking-widest text-muted uppercase">
              The path so far
            </h3>
          </Reveal>
          <div className="mt-8">
            <CareerPath />
          </div>
        </div>

        <Reveal variant="fade" delay={0.1}>
          <h3 className="mt-20 font-mono text-xs tracking-widest text-muted uppercase">
            Education
          </h3>
        </Reveal>
        <ul className="mt-6 border-t border-hairline">
          {site.education.map((school) => (
            <li key={school.institution} className="border-b border-hairline">
              <Reveal variant="fade">
                <div className="grid gap-2 py-6 md:grid-cols-12 md:gap-8">
                  <div className="flex items-start gap-4 md:col-span-5">
                    <OrgLogo logo={school.logo} />
                    <p className="font-display text-lg font-semibold tracking-tight text-text">
                      {school.institution}
                    </p>
                  </div>
                  <div className="md:col-span-4">
                    <p className="font-body text-base text-text">
                      {school.program}
                    </p>
                    {school.note && (
                      <p className="mt-1 font-body text-base text-muted">
                        {school.note}
                      </p>
                    )}
                  </div>
                  <p className="font-mono text-xs text-muted md:col-span-3 md:pt-1 md:text-right">
                    {school.period}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
