import Image from 'next/image';
import {
  siClaude,
  siGithub,
  siIeee,
  siNvidia,
  siOrange,
  type SimpleIcon,
} from 'simple-icons';

/**
 * Logo tiles for employers, schools, issuers and contact channels. Every tile
 * shares one look: a dark square with the logo as a light silhouette. Brand
 * color comes back on hover (`group/logo`), so recognition costs no visual
 * noise at rest. Raster logos are pre-cut by scripts/normalize-logos.py.
 */
export type OrgLogoKey =
  | 'st2i'
  | 'sofrecom'
  | 'orange'
  | 'touchdown'
  | 'aheadit'
  | 'insat'
  | 'iset'
  | 'github'
  | 'linkedin'
  | 'email'
  | 'nvidia'
  | 'claude'
  | 'ieee'
  | 'ieeecs';

type OrgLogoProps = {
  logo: OrgLogoKey;
  size?: 'sm' | 'md';
};

const IMAGE_LOGOS: Partial<Record<OrgLogoKey, string>> = {
  st2i: 'ST2i',
  sofrecom: 'Sofrecom',
  insat: 'INSAT',
  iset: 'ISET Charguia',
  aheadit: 'AHEADIT Group',
  touchdown: 'TouchDown Apps by Cappsule',
  ieeecs: 'IEEE INSAT Computer Society',
};

const BRAND_LOGOS: Partial<Record<OrgLogoKey, { icon: SimpleIcon; label: string }>> = {
  orange: { icon: siOrange, label: 'Orange' },
  nvidia: { icon: siNvidia, label: 'NVIDIA' },
  claude: { icon: siClaude, label: 'Claude by Anthropic' },
  ieee: { icon: siIeee, label: 'IEEE' },
  github: { icon: siGithub, label: 'GitHub' },
};

const MONO = 'var(--color-text)';

// LinkedIn's mark is not in simple-icons; this is a plain "in" glyph, not the logo file.
function LinkedinGlyph() {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label="LinkedIn" className="h-3/5 w-3/5" fill={MONO}>
      <rect x="3" y="9" width="4" height="12" />
      <rect x="3" y="3" width="4" height="4" />
      <path d="M10 9h4v2c.8-1.4 2.2-2.3 4-2.3 2.8 0 4 1.9 4 5V21h-4v-6.6c0-1.6-.6-2.5-1.9-2.5S14 12.9 14 14.4V21h-4z" />
    </svg>
  );
}

function EmailGlyph() {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label="Email" className="h-3/5 w-3/5" fill="none" stroke={MONO} strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3 6l9 7 9-7" />
    </svg>
  );
}

export function OrgLogo({ logo, size = 'md' }: OrgLogoProps) {
  const box = size === 'sm' ? 'h-8 w-8' : 'h-11 w-11';
  const tile = `group/logo relative inline-flex shrink-0 items-center justify-center border border-hairline bg-surface-2 ${box}`;

  const imageAlt = IMAGE_LOGOS[logo];
  if (imageAlt) {
    return (
      <span className={tile}>
        <span className="relative h-[78%] w-[78%]">
          <Image
            src={`/brand/${logo}.png`}
            alt={imageAlt}
            fill
            sizes="44px"
            className="object-contain opacity-85 transition-[filter,opacity] duration-300 [filter:brightness(0)_invert(0.9)] group-hover/logo:opacity-100 group-hover/logo:[filter:none]"
          />
        </span>
      </span>
    );
  }

  const brand = BRAND_LOGOS[logo];
  if (brand) {
    return (
      <span className={tile}>
        <svg viewBox="0 0 24 24" role="img" aria-label={brand.label} className="h-3/5 w-3/5">
          <path
            d={brand.icon.path}
            className="fill-[var(--color-text)] transition-[fill] duration-300 group-hover/logo:fill-[var(--brand)]"
            style={{ '--brand': `#${brand.icon.hex === '181717' ? 'ffffff' : brand.icon.hex}` } as React.CSSProperties}
          />
        </svg>
      </span>
    );
  }

  return <span className={tile}>{logo === 'linkedin' ? <LinkedinGlyph /> : <EmailGlyph />}</span>;
}
