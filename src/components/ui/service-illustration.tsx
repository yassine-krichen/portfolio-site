/**
 * Line drawings for the four services, in the site's square-cornered style.
 * Hairline strokes by default; the accent parts light up on card hover.
 */

const LINE = 'var(--color-muted)';
const DIM = 'var(--color-hairline)';

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 240 140"
      aria-hidden
      className="h-auto w-full [&_.hl]:transition-[stroke,fill,opacity] [&_.hl]:duration-500"
      fill="none"
      strokeWidth="1.5"
    >
      {children}
    </svg>
  );
}

// Documents -> retrieval -> agent graph -> human check.
function AiPipelines() {
  return (
    <Frame>
      {[0, 1, 2].map((i) => (
        <g key={i} stroke={LINE}>
          <rect x={14 + i * 4} y={30 + i * 6} width="34" height="44" fill="var(--color-surface)" />
          <path d={`M${20 + i * 4} ${44 + i * 6}h20M${20 + i * 4} ${52 + i * 6}h14`} />
        </g>
      ))}
      <path d="M62 66h24" stroke={DIM} strokeDasharray="3 3" />
      <circle cx="104" cy="44" r="7" stroke={LINE} />
      <circle cx="104" cy="92" r="7" stroke={LINE} />
      <circle cx="138" cy="68" r="9" className="hl stroke-[var(--color-muted)] group-hover:stroke-[var(--color-accent)]" />
      <path d="M90 66l7-17M90 70l7 16M111 47l19 15M111 89l19-15" stroke={LINE} />
      <path d="M147 68h26" stroke={DIM} strokeDasharray="3 3" />
      <rect x="178" y="48" width="44" height="40" stroke={LINE} />
      <path
        d="M188 68l8 8 16-16"
        strokeWidth="2.5"
        className="hl stroke-[var(--color-muted)] group-hover:stroke-[var(--color-accent)]"
      />
      <text x="178" y="104" fontSize="8" fill="var(--color-muted)" fontFamily="var(--font-jetbrains), monospace">
        human review
      </text>
    </Frame>
  );
}

// A browser window with front end and an API underneath.
function FullStack() {
  return (
    <Frame>
      <rect x="20" y="16" width="200" height="86" stroke={LINE} />
      <path d="M20 30h200" stroke={LINE} />
      {[30, 38, 46].map((x) => (
        <rect key={x} x={x - 3} y="20" width="5" height="5" fill={LINE} />
      ))}
      <rect x="34" y="42" width="70" height="46" className="hl fill-[var(--color-surface-2)] group-hover:fill-[color-mix(in_srgb,var(--color-accent)_18%,transparent)]" stroke={LINE} />
      <path d="M118 46h86M118 56h64M118 66h76M118 80h40" stroke={LINE} />
      <path d="M120 102v14" stroke={DIM} strokeDasharray="3 3" />
      <rect x="84" y="116" width="72" height="18" stroke={LINE} />
      <text x="100" y="128" fontSize="8" fill="var(--color-muted)" fontFamily="var(--font-jetbrains), monospace">
        API + DB
      </text>
    </Frame>
  );
}

// Services exchanging messages around a database.
function Backend() {
  return (
    <Frame>
      <ellipse cx="120" cy="38" rx="30" ry="9" stroke={LINE} />
      <path d="M90 38v34c0 5 13 9 30 9s30-4 30-9V38" stroke={LINE} />
      <path d="M90 55c0 5 13 9 30 9s30-4 30-9" stroke={DIM} />
      {[
        [26, 100],
        [104, 110],
        [182, 100],
      ].map(([x, y]) => (
        <rect key={x} x={x} y={y} width="34" height="22" stroke={LINE} fill="var(--color-surface)" />
      ))}
      <path d="M43 100L98 74M121 110V84M199 100l-55-26" stroke={DIM} strokeDasharray="3 3" />
      <rect
        x="64"
        y="84"
        width="6"
        height="6"
        className="hl fill-[var(--color-muted)] group-hover:fill-[var(--color-accent)]"
      />
      <rect
        x="166"
        y="84"
        width="6"
        height="6"
        className="hl fill-[var(--color-muted)] group-hover:fill-[var(--color-accent)]"
      />
      <path d="M60 111h44M138 111h44" stroke={LINE} />
    </Frame>
  );
}

// A landing page wireframe with a hero and a call to action.
function Sites() {
  return (
    <Frame>
      <rect x="40" y="10" width="160" height="124" stroke={LINE} />
      <path d="M40 24h160" stroke={LINE} />
      <path d="M54 44h90M54 54h60" stroke="var(--color-text)" strokeWidth="3" />
      <path d="M54 68h110M54 76h96" stroke={LINE} />
      <rect
        x="54"
        y="88"
        width="44"
        height="14"
        className="hl fill-[var(--color-muted)] group-hover:fill-[var(--color-accent)]"
      />
      <rect x="150" y="40" width="36" height="36" stroke={LINE} />
      <path d="M150 76l12-14 9 9 6-6 9 11" stroke={LINE} />
      {[54, 104, 154].map((x) => (
        <rect key={x} x={x} y="112" width="32" height="14" stroke={DIM} />
      ))}
    </Frame>
  );
}

const ILLUSTRATIONS: Record<string, () => React.JSX.Element> = {
  '~/ai-pipelines': AiPipelines,
  '~/full-stack': FullStack,
  '~/backend': Backend,
  '~/sites': Sites,
};

export function ServiceIllustration({ label }: { label: string }) {
  const Illustration = ILLUSTRATIONS[label];
  return Illustration ? <Illustration /> : null;
}
