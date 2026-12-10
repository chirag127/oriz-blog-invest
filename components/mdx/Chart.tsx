'use client';

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { ChartProps } from './chart-types';

const ChartImpl = lazy(() => import('./ChartImpl'));

function Placeholder() {
  return <div className="h-72 w-full animate-pulse rounded-md bg-muted motion-reduce:animate-none" />;
}

/**
 * Line or bar chart. recharts loads only when the chart nears the viewport. The data is always in a
 * plain table below the chart, so it reads without JavaScript and with a screen reader.
 */
export function Chart(props: ChartProps) {
  const { title, data = [], series = [], xKey, xLabel, note } = props;
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px' },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} className="not-prose my-6 rounded-lg border bg-card p-4 text-card-foreground">
      {title && <figcaption className="mb-3 text-sm font-semibold">{title}</figcaption>}
      <div aria-hidden="true">
        {visible ? (
          <Suspense fallback={<Placeholder />}>
            <ChartImpl {...props} />
          </Suspense>
        ) : (
          <Placeholder />
        )}
      </div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
          Show the data
        </summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr>
                <th className="border-b p-1.5 font-medium">{xLabel ?? xKey}</th>
                {series.map((s) => (
                  <th key={s.key} className="border-b p-1.5 font-medium">
                    {s.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={String(row[xKey])}>
                  <td className="border-b p-1.5">{String(row[xKey] ?? '')}</td>
                  {series.map((s) => (
                    <td key={s.key} className="border-b p-1.5">
                      {String(row[s.key] ?? '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
      {note && <p className="mt-2 text-xs text-muted-foreground">{note}</p>}
    </figure>
  );
}
