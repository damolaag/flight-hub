// Google Ad Manager slot configuration.
//
// Every page has the same three in-content placements (top, mid, footer) plus
// the bottom anchor. The div ids are reused across pages because only one page
// is on screen at a time. To report on a placement separately, create a new ad
// unit in GAM and change its `path` here; nothing else needs to change.

type Size = [number, number] | "fluid";
type SizeMapping = Array<[[number, number], Size[]]>;

export type AdPlacementConfig = {
  path: string;
  divId: string;
  sizes: Size[];
  mapping: SizeMapping;
};

const NETWORK = "/23043164651";

// Banner placements (top of page and above the footer). Same sizes as before,
// including the 336x280 on phones and tablets.
const BANNER_MAPPING: SizeMapping = [
  [[1024, 0], [[970, 90], [960, 90], [728, 90], "fluid"]],
  [[768, 0], [[728, 90], [336, 280], [320, 100], "fluid"]],
  [[0, 0], [[336, 280], [320, 100], [320, 50], [300, 100], [300, 50], "fluid"]],
];

// Mid-content placement can also take rectangles.
const MID_MAPPING: SizeMapping = [
  [[1024, 0], [[970, 90], [960, 90], [728, 90], [336, 280], [300, 250], "fluid"]],
  [[768, 0], [[728, 90], [336, 280], [300, 250], [320, 100], "fluid"]],
  [[0, 0], [[336, 280], [300, 250], [320, 100], [320, 50], [300, 100], [300, 50], "fluid"]],
];

function sizesOf(mapping: SizeMapping): Size[] {
  const seen = new Set<string>();
  const all: Size[] = [];
  for (const [, sizes] of mapping) {
    for (const size of sizes) {
      const key = JSON.stringify(size);
      if (!seen.has(key)) {
        seen.add(key);
        all.push(size);
      }
    }
  }
  return all;
}

function placement(path: string, divId: string, mapping: SizeMapping): AdPlacementConfig {
  return { path: `${NETWORK}/${path}`, divId, sizes: sizesOf(mapping), mapping };
}

export const AD_PLACEMENTS = {
  // Directly below the header.
  top: placement("flighthub_banner1", "div-gpt-ad-1790265245157-0", BANNER_MAPPING),
  // Middle of the page: between the fare picks and the results on the home
  // page, halfway through the article on guide pages.
  mid: placement("flighthub_banner1", "div-gpt-ad-flighthub-mid-0", MID_MAPPING),
  // Just above the footer.
  footer: placement("flighthub_banner1", "div-gpt-ad-flighthub-before-footer-0", BANNER_MAPPING),
} satisfies Record<string, AdPlacementConfig>;

export type AdPlacement = keyof typeof AD_PLACEMENTS;

// Google's own bottom anchor (out-of-page format), shown on every page.
export const ANCHOR_PATH = `${NETWORK}/flighthub/flighthub_anchor`;
