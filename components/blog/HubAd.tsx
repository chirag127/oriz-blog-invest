import { AdSlot } from '@chirag127/ads';

interface HubAdProps {
  /** Never render ads on posts marked sensitive:true or on any AI output. */
  readonly sensitive?: boolean;
  readonly isAiOutput?: boolean;
}

export function HubAd({ sensitive = false, isAiOutput = false }: HubAdProps) {
  if (sensitive || isAiOutput) return null;
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_INPAGE ?? '';
  if (!slot) return null;
  return <AdSlot slot={slot} className="my-8" />;
}
