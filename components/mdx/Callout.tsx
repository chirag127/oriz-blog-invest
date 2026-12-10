import { Info, Lightbulb, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';

type CalloutType = 'warning' | 'info' | 'tip';

const STYLES: Record<CalloutType, { box: string; icon: ReactNode; label: string }> = {
  warning: {
    box: 'border-amber-500/50 bg-amber-50 dark:bg-amber-950/30',
    icon: <TriangleAlert className="size-5 text-amber-700 dark:text-amber-400" aria-hidden="true" />,
    label: 'Warning',
  },
  info: {
    box: 'border-sky-500/50 bg-sky-50 dark:bg-sky-950/30',
    icon: <Info className="size-5 text-sky-700 dark:text-sky-400" aria-hidden="true" />,
    label: 'Note',
  },
  tip: {
    box: 'border-emerald-500/50 bg-emerald-50 dark:bg-emerald-950/30',
    icon: <Lightbulb className="size-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />,
    label: 'Tip',
  },
};

interface CalloutProps {
  readonly type?: string;
  readonly title?: string;
  readonly children?: ReactNode;
}

export function Callout({ type = 'info', title, children }: CalloutProps) {
  const style = STYLES[(type in STYLES ? type : 'info') as CalloutType];
  return (
    <aside
      className={`not-prose my-6 flex gap-3 rounded-lg border p-4 text-sm leading-relaxed text-foreground ${style.box}`}
      aria-label={title ?? style.label}
    >
      <span className="mt-0.5 shrink-0">{style.icon}</span>
      <div className="min-w-0 space-y-2 [&_a]:underline [&_p]:m-0">
        {title && <p className="font-semibold">{title}</p>}
        <div className="space-y-2">{children}</div>
      </div>
    </aside>
  );
}
