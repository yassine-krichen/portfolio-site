'use client';

import { useEffect, useId, useState } from 'react';

type ArchitectureDiagramProps = {
  source: string;
  title: string;
  /** the project's identity color, used for node borders */
  color: string;
};

/**
 * Renders a README's Mermaid source in the browser. Mermaid is imported only
 * when a case-study page mounts this, so the home page never loads it. The
 * source is static content from this repository, rendered with Mermaid's
 * strict security level.
 */
export function ArchitectureDiagram({ source, title, color }: ArchitectureDiagramProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function render() {
      try {
        const { default: mermaid } = await import('mermaid');
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          fontFamily: 'var(--font-jetbrains), ui-monospace, monospace',
          themeVariables: {
            darkMode: true,
            background: '#111317',
            primaryColor: '#15181d',
            primaryBorderColor: color,
            primaryTextColor: '#ececec',
            secondaryColor: '#15181d',
            tertiaryColor: '#111317',
            lineColor: '#5b616b',
            textColor: '#ececec',
            edgeLabelBackground: '#111317',
            clusterBkg: '#111317',
            actorBkg: '#15181d',
            actorBorder: color,
            actorTextColor: '#ececec',
            signalColor: '#8a8f98',
            signalTextColor: '#ececec',
            labelBoxBkgColor: '#15181d',
            labelBoxBorderColor: color,
            noteBkgColor: '#1f2329',
            noteTextColor: '#ececec',
            noteBorderColor: color,
            fontSize: '13px',
          },
          flowchart: { curve: 'basis', padding: 14 },
        });
        const { svg: rendered } = await mermaid.render(`arch-${id}`, source);
        if (!cancelled) setSvg(rendered);
      } catch {
        if (!cancelled) setFailed(true);
      }
    }

    render();
    return () => {
      cancelled = true;
    };
  }, [source, color, id]);

  return (
    <figure className="border border-hairline bg-surface">
      <figcaption className="flex items-center justify-between border-b border-hairline px-5 py-3 font-mono text-[0.65rem] tracking-widest text-muted uppercase">
        <span>{title}</span>
        <span>from the README</span>
      </figcaption>
      <div className="overflow-x-auto p-5 md:p-8">
        {svg ? (
          <div
            role="img"
            aria-label={`${title} architecture diagram`}
            className="mx-auto flex justify-center [&_svg]:h-auto [&_svg]:max-w-full"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : failed ? (
          <pre className="font-mono text-xs leading-relaxed text-muted">{source}</pre>
        ) : (
          <div aria-hidden className="h-64 animate-pulse bg-surface-2" />
        )}
      </div>
    </figure>
  );
}
