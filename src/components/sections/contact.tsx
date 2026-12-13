import { Container } from '@/components/layout/container';
import { Reveal } from '@/components/ui/reveal';
import { OrgLogo, type OrgLogoKey } from '@/components/ui/org-logo';
import { SectionLabel } from '@/components/ui/section-label';
import { SplitText } from '@/components/ui/split-text';
import { site, hasLink, displayUrl } from '@/content/site';

const socialLinks: { label: string; cursor: string; logo: OrgLogoKey; value: string; href: string }[] = [
  { label: 'Email', cursor: 'say hi', logo: 'email', value: site.email, href: `mailto:${site.email}` },
  { label: 'LinkedIn', cursor: 'connect', logo: 'linkedin', value: displayUrl(site.linkedin), href: site.linkedin },
  { label: 'GitHub', cursor: 'browse repos', logo: 'github', value: displayUrl(site.github), href: site.github },
];

export function Contact() {
  return (
    <section id="contact" className="py-28 md:py-36">
      <Container>
        <Reveal variant="fade">
          <SectionLabel>~/contact</SectionLabel>
        </Reveal>

        <h2 className="mt-8 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-text">
          <SplitText text={site.contact.heading} by="char" stagger={0.03} />
        </h2>

        <Reveal variant="fade-up" delay={0.15}>
          <p className="mt-6 max-w-md font-body text-lg text-muted">
            {site.contact.subline}
          </p>
        </Reveal>

        <Reveal variant="fade-up" delay={0.25}>
          <ul className="mt-12 grid gap-px border border-hairline bg-hairline sm:grid-cols-3">
            {socialLinks.map((link) => {
              const isEmail = link.label === 'Email';
              const live = isEmail || hasLink(link.href);
              const href = live ? link.href : '#';
              return (
                <li key={link.label}>
                  <a
                    href={href}
                    data-cursor={link.cursor}
                    {...(!isEmail && live
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="group flex h-full items-start justify-between bg-surface p-6 transition-colors duration-300 hover:bg-surface-2"
                  >
                    <span className="flex min-w-0 flex-col items-start gap-4">
                    <OrgLogo logo={link.logo} />
                    <span className="min-w-0">
                      <span className="block font-mono text-xs tracking-widest text-muted uppercase">
                        {link.label}
                      </span>
                      <span className="mt-1 block font-body text-sm break-words text-text xl:text-base">
                        {link.value}
                      </span>
                    </span>
                    </span>
                    <span aria-hidden className="ml-3 shrink-0 text-muted transition-colors group-hover:text-accent">
                      ↗
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
