import { lazy, Suspense, useEffect, useState } from 'react';
import type { ChartProps } from './chart-types';

const ChartImpl = lazy(() => import('./ChartImpl'));

function Placeholder() {
  return <div className="h-72 w-full animate-pulse rounded-md bg-muted motion-reduce:animate-none" />;
}

/** Line or bar chart island. Hydrates when it nears the viewport; recharts loads after that. */
export default function ChartView(props: ChartProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <Placeholder />;
  return (
    <Suspense fallback={<Placeholder />}>
      <ChartImpl {...props} />
    </Suspense>
  );
}
