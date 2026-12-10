'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type { ChartSpec } from './chart-spec';

const ChartInner = dynamic(() => import('./ChartInner'), {
  ssr: false,
  loading: () => <div className="h-[300px] animate-pulse rounded-md bg-muted motion-reduce:animate-none" />,
});

/**
 * A chart from inline data. The data table is in the static HTML (readable without JavaScript and by screen
 * readers); recharts loads only when the chart scrolls near the viewport.
 */
export function Chart({ spec }: { readonly spec: ChartSpec }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={ref} className="not-prose my-6 rounded-lg border bg-card p-4">
      <figcaption className="mb-3 font-semibold">{spec.title}</figcaption>
      <div aria-hidden="true">{visible ? <ChartInner spec={spec} /> : <div className="h-[300px]" />}</div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted-foreground">Show the data as a table</summary>
        <table className="mt-2 w-full border-collapse text-left">
          <thead>
            <tr>
              <th className="border-b py-1 pe-4">{spec.xLabel ?? 'x'}</th>
              <th className="border-b py-1">{spec.yLabel ?? 'y'}</th>
            </tr>
          </thead>
          <tbody>
            {spec.data.map((point) => (
              <tr key={String(point.x)}>
                <td className="border-b py-1 pe-4">{point.x}</td>
                <td className="border-b py-1">{point.y}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
