import { ArrowUpRight, Calculator } from 'lucide-react';
import { resolveToolMeta } from '@/lib/tools';

interface ToolLinkProps {
  readonly app?: string;
  readonly tool?: string;
}

/** Card linking to a free oriz.in tool. Plain link: no script, no tracking. */
export function ToolLink({ app = '', tool = '' }: ToolLinkProps) {
  const meta = resolveToolMeta(app, tool);
  return (
    <a
      href={meta.href}
      className="not-prose group my-6 flex items-start gap-3 rounded-lg border bg-card p-4 text-card-foreground no-underline transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
        <Calculator className="size-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Free tool · {meta.appLabel}
        </span>
        <span className="mt-0.5 flex items-center gap-1 font-semibold">
          {meta.title}
          <ArrowUpRight
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </span>
        <span className="mt-1 block text-sm text-muted-foreground">{meta.description}</span>
      </span>
    </a>
  );
}
