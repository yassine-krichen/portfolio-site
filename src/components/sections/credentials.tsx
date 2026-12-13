import { Container } from '@/components/layout/container';
import { OrgLogo } from '@/components/ui/org-logo';
import { Reveal } from '@/components/ui/reveal';
import { SectionLabel } from '@/components/ui/section-label';
import { site, type Credential } from '@/content/site';

function CredentialRow({ item }: { item: Credential }) {
  const body = (
    <span className="flex items-start gap-3">
      {item.logo && <OrgLogo logo={item.logo} size="sm" />}
      <span>
      <span className="block font-body text-base text-text transition-colors group-hover/row:text-accent">
        {item.name}
      </span>
      <span className="mt-1 block font-mono text-xs text-muted">
        {item.issuer}
        {item.date ? `, ${item.date}` : ''}
      </span>
      </span>
    </span>
  );

  if (!item.href) {
    return <div className="py-4">{body}</div>;
  }

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="verify ↗"
      aria-label={`${item.name}, ${item.issuer}: verify (opens in a new tab)`}
      className="group/row flex items-start justify-between gap-4 py-4"
    >
      <span>{body}</span>
      <span className="shrink-0 font-mono text-xs text-muted transition-colors group-hover/row:text-accent">
        verify ↗
      </span>
    </a>
  );
}

/** Certifications link to their issuer's verification page; honors without a public page stay plain text. */
export function Credentials() {
  return (
    <section id="credentials" className="border-b border-hairline py-28 md:py-36">
      <Container>
        <Reveal variant="fade">
          <SectionLabel>~/credentials</SectionLabel>
        </Reveal>
        <Reveal variant="fade-up" delay={0.08}>
          <h2 className="mt-8 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-text md:text-5xl">
            Certificates you can verify, and the honors behind them.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px border border-hairline bg-hairline lg:grid-cols-3">
          {site.credentialGroups.map((group, i) => (
            <Reveal
              key={group.label}
              variant="fade-up"
              delay={i * 0.1}
              className="bg-surface p-7 md:p-8"
            >
              <h3 className="flex items-center gap-3 font-mono text-xs tracking-widest text-accent">
                {group.logo && <OrgLogo logo={group.logo} size="sm" />}
                {group.label}
              </h3>
              <ul className="mt-4 divide-y divide-hairline">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <CredentialRow item={item} />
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
