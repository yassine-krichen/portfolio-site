/**
 * A glyph for what kind of win a number is, so the reader gets "faster",
 * "more accurate", "smaller" or "safer" before reading the label.
 */

export type MetricKind = 'speed' | 'precision' | 'reduction' | 'safety' | 'scale';

const RULES: { kind: MetricKind; test: RegExp }[] = [
  { kind: 'reduction', test: /^[−-]|less|fewer|cut|token|→ 1\b|58 → 4/i },
  { kind: 'speed', test: /ms\b|\bs\b|real.?time|faster|compile|tflops|×|blocking|per match|per call|median/i },
  { kind: 'safety', test: /test|injection|exploit|valid|approval|dead/i },
  { kind: 'precision', test: /recall|precision|f1|faithful|accura|expected entry|gold/i },
];

export function metricKind(figure: string, label: string): MetricKind {
  const text = `${figure} ${label}`;
  return RULES.find((rule) => rule.test.test(text))?.kind ?? 'scale';
}

const GLYPHS: Record<MetricKind, React.ReactNode> = {
  // lightning bolt
  speed: <path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="currentColor" />,
  // crosshair on target
  precision: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 1v5M12 18v5M1 12h5M18 12h5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </g>
  ),
  // descending trend
  reduction: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M2 5l7 7 4-4 9 9" />
      <path d="M15 17h7v-7" />
    </g>
  ),
  // shield with a check
  safety: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" />
      <path d="M8 12l3 3 5-6" />
    </g>
  ),
  // rising bars
  scale: (
    <g fill="currentColor">
      <rect x="3" y="13" width="4" height="8" />
      <rect x="10" y="8" width="4" height="13" />
      <rect x="17" y="3" width="4" height="18" />
    </g>
  ),
};

type MetricIconProps = {
  figure: string;
  label: string;
  className?: string;
  /** defaults to currentColor */
  color?: string;
};

export function MetricIcon({ figure, label, className, color }: MetricIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} style={color ? { color } : undefined}>
      {GLYPHS[metricKind(figure, label)]}
    </svg>
  );
}
