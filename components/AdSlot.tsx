"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { AD_PLACEMENTS, type AdPlacement } from "@/lib/ads";

type AdSlotProps = {
  slotId: AdPlacement;
  className?: string;
};

function PlacedAd({ slotId, className = "" }: AdSlotProps) {
  const config = AD_PLACEMENTS[slotId];

  useEffect(() => {
    window.googletag = window.googletag || ({ cmd: [] } as unknown as GoogleTagApi);

    let slot: GptSlot | null = null;
    let cancelled = false;

    window.googletag.cmd.push(() => {
      const googletag = window.googletag!;
      if (cancelled || !document.getElementById(config.divId)) return;

      // A slot left over from a previous page would block the new request.
      const stale = googletag.pubads().getSlots().filter((s) => s.getSlotElementId() === config.divId);
      if (stale.length) googletag.destroySlots(stale);

      const mapping = googletag.sizeMapping();
      for (const [viewport, sizes] of config.mapping) mapping.addSize(viewport, sizes);

      slot = googletag.defineSlot(config.path, config.sizes, config.divId);
      if (!slot) return;
      slot.defineSizeMapping(mapping.build()).addService(googletag.pubads());
      window.fhAds?.register(slot);
      googletag.display(config.divId);
    });

    return () => {
      cancelled = true;
      window.googletag?.cmd.push(() => {
        if (!slot) return;
        window.fhAds?.unregister(slot.getSlotElementId());
        window.googletag!.destroySlots([slot]);
      });
    };
  }, [config]);

  return (
    <aside className={`ad-slot ad-slot-${slotId} ${className}`} aria-label="Advertisement">
      <span>Advertisement</span>
      <div id={config.divId} className="gpt-ad" data-ad-slot={slotId} />
    </aside>
  );
}

// Keyed on the route, so every page view destroys the old slot and requests a
// fresh ad.
export function AdSlot(props: AdSlotProps) {
  const pathname = usePathname();
  return <PlacedAd key={pathname} {...props} />;
}
