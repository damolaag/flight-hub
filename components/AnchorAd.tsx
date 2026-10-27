"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ANCHOR_PATH } from "@/lib/ads";

// Google's bottom anchor. It is defined once and stays across pages; on each
// route change it is refreshed, which starts a new page view in GAM and loads
// a new ad. The refresh runs in a layout effect so it happens before the new
// page's slots load. Renders nothing: GPT creates the anchor itself.
export function AnchorAd() {
  const pathname = usePathname();
  const firstPath = useRef(pathname);
  const anchorId = useRef<string | null>(null);

  useEffect(() => {
    window.googletag = window.googletag || ({ cmd: [] } as unknown as GoogleTagApi);
    let slot: GptSlot | null = null;

    window.googletag.cmd.push(() => {
      const googletag = window.googletag!;
      slot = googletag.defineOutOfPageSlot(ANCHOR_PATH, googletag.enums.OutOfPageFormat.BOTTOM_ANCHOR);
      // null when the page or browser doesn't support anchors.
      if (!slot) return;
      slot.addService(googletag.pubads());
      anchorId.current = slot.getSlotElementId();
      window.fhAds?.register(slot);
      googletag.display(slot);
    });

    return () => {
      window.googletag?.cmd.push(() => {
        if (!slot) return;
        window.fhAds?.unregister(slot.getSlotElementId());
        window.googletag!.destroySlots([slot]);
        anchorId.current = null;
      });
    };
  }, []);

  useLayoutEffect(() => {
    if (pathname === firstPath.current) return;
    firstPath.current = "";
    window.googletag?.cmd.push(() => {
      if (anchorId.current) window.fhAds?.refreshNow(anchorId.current);
    });
  }, [pathname]);

  return null;
}
