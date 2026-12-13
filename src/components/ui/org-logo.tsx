import Image from 'next/image';
import { siClaude, siGithub, siIeee, siNvidia, siOrange } from 'simple-icons';

/**
 * Logo tiles for employers, schools and contact channels. Real logos where a
 * clean source exists; otherwise a monogram, so no tile is a blurry guess.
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
  | 'ieee';

type OrgLogoProps = {
  logo: OrgLogoKey;
  size?: 'sm' | 'md';
};

const IMAGE_LOGOS: Partial<Record<OrgLogoKey, { src: string; alt: string }>> = {
  st2i: { src: '/logos/st2i.png', alt: 'ST2i' },
  sofrecom: { src: '/logos/sofrecom.png', alt: 'Sofrecom' },
  insat: { src: '/logos/insat.png', alt: 'INSAT' },
};

const MONOGRAMS: Partial<Record<OrgLogoKey, { text: string; label: string }>> = {
  touchdown: { text: 'TD', label: 'TouchDown Apps' },
  aheadit: { text: 'AH', label: 'AHEADIT Group' },
  iset: { text: 'IC', label: 'ISET Charguia' },
};

function BrandPath({ path, color, label }: { path: string; color: string; label: string }) {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label={label} className="h-3/5 w-3/5">
      <path d={path} fill={color} />
    </svg>
  );
}

// LinkedIn's mark is not in simple-icons; this is a plain "in" glyph, not the logo file.
function LinkedinGlyph() {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label="LinkedIn" className="h-3/5 w-3/5">
      <rect x="3" y="9" width="4" height="12" fill="var(--color-text)" />
      <rect x="3" y="3" width="4" height="4" fill="var(--color-text)" />
      <path d="M10 9h4v2c.8-1.4 2.2-2.3 4-2.3 2.8 0 4 1.9 4 5V21h-4v-6.6c0-1.6-.6-2.5-1.9-2.5S14 12.9 14 14.4V21h-4z" fill="var(--color-text)" />
    </svg>
  );
}

function EmailGlyph() {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label="Email" className="h-3/5 w-3/5" fill="none" stroke="var(--color-text)" strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3 6l9 7 9-7" />
    </svg>
  );
}

export function OrgLogo({ logo, size = 'md' }: OrgLogoProps) {
  const box = size === 'sm' ? 'h-8 w-8' : 'h-11 w-11';
  const image = IMAGE_LOGOS[logo];
  const monogram = MONOGRAMS[logo];

  if (image) {
    return (
      <span className={`relative inline-block shrink-0 overflow-hidden bg-white ${box}`}>
        <Image src={image.src} alt={image.alt} fill sizes="44px" className="object-contain" />
      </span>
    );
  }

  if (monogram) {
    return (
      <span
        role="img"
        aria-label={monogram.label}
        className={`inline-flex shrink-0 items-center justify-center border border-hairline bg-surface-2 font-mono text-[0.7rem] font-semibold tracking-wider text-text ${box}`}
      >
        {monogram.text}
      </span>
    );
  }

  const tile = `inline-flex shrink-0 items-center justify-center ${box}`;
  switch (logo) {
    case 'orange':
      return (
        <span className={`${tile} bg-black`}>
          <BrandPath path={siOrange.path} color={`#${siOrange.hex}`} label="Orange" />
        </span>
      );
    // Contact channels share one monochrome style.
    case 'github':
      return (
        <span className={`${tile} border border-hairline bg-surface-2`}>
          <BrandPath path={siGithub.path} color="var(--color-text)" label="GitHub" />
        </span>
      );
    case 'linkedin':
      return (
        <span className={`${tile} border border-hairline bg-surface-2`}>
          <LinkedinGlyph />
        </span>
      );
    // Issuers keep their brand color: the recognition is the point.
    case 'nvidia':
      return (
        <span className={`${tile} bg-black`}>
          <BrandPath path={siNvidia.path} color={`#${siNvidia.hex}`} label="NVIDIA" />
        </span>
      );
    case 'claude':
      return (
        <span className={`${tile} bg-[#f5f0e8]`}>
          <BrandPath path={siClaude.path} color={`#${siClaude.hex}`} label="Claude by Anthropic" />
        </span>
      );
    case 'ieee':
      return (
        <span className={`${tile} bg-white`}>
          <BrandPath path={siIeee.path} color={`#${siIeee.hex}`} label="IEEE" />
        </span>
      );
    default:
      return (
        <span className={`${tile} border border-hairline bg-surface-2`}>
          <EmailGlyph />
        </span>
      );
  }
}
