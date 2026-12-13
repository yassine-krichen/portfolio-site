import { Container } from '@/components/layout/container';
import { Counter } from '@/components/ui/counter';
import { Reveal } from '@/components/ui/reveal';
import { SectionLabel } from '@/components/ui/section-label';
import { StackIcon } from '@/components/ui/stack-icon';
import { site } from '@/content/site';

export function Stack() {
  return (
    <section id="stack" className="border-b border-hairline py-28 md:py-36">
      <Container>
        <Reveal variant="fade">
          <SectionLabel>stack//</SectionLabel>
        </Reveal>

        {/* stats: every number is countable from the CV, the repos or the credentials below */}
        <dl className="mt-10 grid grid-cols-2 gap-px border border-hairline bg-hairline md:grid-cols-4">
          {site.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse justify-end bg-surface p-7 md:p-8"
            >
              <dt className="mt-3 font-mono text-xs tracking-widest text-muted uppercase">
                {stat.label}
              </dt>
              <dd className="font-display text-5xl font-bold tracking-tight text-text md:text-6xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>

        {/* the CV's skills, grouped; icons are decorative, names are always text */}
        <div className="mt-px grid gap-px border-x border-b border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {site.stack.map((group, i) => (
            <Reveal
              key={group.label}
              variant="fade-up"
              delay={i * 0.08}
              className="bg-surface p-7"
            >
              <h3 className="font-mono text-xs tracking-widest text-accent">
                {group.label}
              </h3>
              <ul className="mt-5 space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-3 font-body text-sm text-text"
                  >
                    {item.icon ? (
                      <StackIcon
                        icon={item.icon}
                        className="h-4 w-4 shrink-0 text-muted"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="flex h-4 w-4 shrink-0 items-center justify-center"
                      >
                        <span className="h-px w-2 bg-muted" />
                      </span>
                    )}
                    {item.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
