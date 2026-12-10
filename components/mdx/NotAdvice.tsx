import { formatIsoDate } from '@/lib/format';

/** The YMYL box every tax post starts with. */
export function NotAdvice({ lastChecked }: { readonly lastChecked: string }) {
  return (
    <aside
      aria-label="Not tax advice"
      className="not-prose my-6 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-[0.95rem] leading-relaxed"
    >
      <p className="font-semibold">General information, not tax advice.</p>
      <p className="mt-1">
        The author is not a chartered accountant or a registered tax adviser. Rules change every year, so
        check the official sources at the end of this post or ask a professional before you act. Last checked{' '}
        <time dateTime={lastChecked}>{formatIsoDate(lastChecked)}</time>.
      </p>
    </aside>
  );
}
