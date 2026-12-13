import { site, SITE_URL, hasLink } from '@/content/site';

const alumniOf = [
  {
    '@type': 'CollegeOrUniversity',
    name: 'INSAT, National Institute of Applied Science and Technology',
    address: { '@type': 'PostalAddress', addressLocality: 'Tunis', addressCountry: 'TN' },
  },
  {
    '@type': 'CollegeOrUniversity',
    name: 'ISET Charguia, Higher Institute of Technological Studies',
    address: { '@type': 'PostalAddress', addressLocality: 'Tunis', addressCountry: 'TN' },
  },
];

/**
 * Person structured data (schema.org) for rich results + entity recognition.
 * Server component, emitted in the initial HTML with no client JS.
 */
export function PersonJsonLd() {
  const sameAs = [site.linkedin, site.github].filter(hasLink);

  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.role,
    description: site.description,
    url: SITE_URL,
    email: `mailto:${site.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tunis',
      addressCountry: 'TN',
    },
    alumniOf,
    knowsAbout: site.stack.flatMap((group) =>
      group.items.map((item) => item.name),
    ),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <script
      type="application/ld+json"
      // `<` is escaped so no string in the payload can close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
