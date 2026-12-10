'use client';

import { useEffect, useId, useRef, useState } from 'react';

/**
 * Renders a mermaid diagram. The source text is in the static HTML; mermaid (a large library) is imported
 * only when the diagram scrolls near the viewport.
 */
export function Mermaid({ chart }: { readonly chart: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let cancelled = false;
    const render = async () => {
      try {
        const { default: mermaid } = await import('mermaid');
        const dark = document.documentElement.classList.contains('dark');
        mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'neutral', securityLevel: 'strict' });
        const result = await mermaid.render(`mermaid-${id}`, chart);
        if (!cancelled) setSvg(result.svg);
      } catch {
        if (!cancelled) setFailed(true);
      }
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void render();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(node);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [chart, id]);

  return (
    <figure className="not-prose my-6" data-pagefind-ignore="all">
      <div ref={ref} className="oriz-mermaid overflow-x-auto rounded-lg border bg-card p-4">
        {svg ? (
          // biome-ignore lint/security/noDangerouslySetInnerHtml: SVG produced by mermaid with securityLevel strict
          <div role="img" aria-label="Diagram" dangerouslySetInnerHTML={{ __html: svg }} />
        ) : (
          <pre className="whitespace-pre-wrap text-sm text-muted-foreground">{chart}</pre>
        )}
      </div>
      {failed && (
        <figcaption className="mt-2 text-sm text-muted-foreground">
          The diagram could not be drawn; its source is shown.
        </figcaption>
      )}
    </figure>
  );
}
