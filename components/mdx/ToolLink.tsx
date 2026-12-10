import { ArrowUpRight, Calculator } from 'lucide-react';
import { resolveToolLink } from '@/lib/tools';

/** A card that links to a free Oriz tool, for example `<ToolLink app="money" tool="regime-compare" />`. */
export function ToolLink({ app, tool }: { readonly app: string; readonly tool: string }) {
  const info = resolveToolLink(app, tool);
  return (
    <a
      href={info.href}
      className="not-prose group my-6 flex items-start gap-3 rounded-lg border bg-card p-4 text-card-foreground no-underline transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Calculator className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <span className="flex-1">
        <span className="flex items-center gap-1 font-semibold">
          {info.title}
          <ArrowUpRight
            className="size-4 opacity-60 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
        <span className="mt-1 block text-sm text-muted-foreground">{info.description}</span>
      </span>
    </a>
  );
}
