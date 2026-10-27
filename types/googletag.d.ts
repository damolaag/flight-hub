export {};

declare global {
  type GptSize = [number, number] | "fluid";

  interface GptSlot {
    addService(service: GptPubAdsService): GptSlot;
    defineSizeMapping(mapping: unknown): GptSlot;
    getSlotElementId(): string;
  }

  interface GptPubAdsService {
    getSlots(): GptSlot[];
  }

  interface GptSizeMappingBuilder {
    addSize(viewportSize: [number, number], slotSize: GptSize[]): GptSizeMappingBuilder;
    build(): unknown;
  }

  interface GoogleTagApi {
    cmd: { push(callback: () => void): number | void };
    defineOutOfPageSlot(path: string, format: string): GptSlot | null;
    defineSlot(path: string, sizes: GptSize[], divId: string): GptSlot | null;
    destroySlots(slots: GptSlot[]): boolean;
    display(slotOrDivId: GptSlot | string): void;
    enums: { OutOfPageFormat: { BOTTOM_ANCHOR: string } };
    pubads(): GptPubAdsService;
    sizeMapping(): GptSizeMappingBuilder;
  }

  // Slot manager defined in app/layout.tsx.
  interface FlightHubAds {
    register(slot: GptSlot, alwaysInView?: boolean): void;
    unregister(divId: string): void;
    refreshNow(divId: string): void;
  }

  interface Window {
    googletag?: GoogleTagApi;
    fhAds?: FlightHubAds;
    updateGptConsentState?: (consentedToAds: boolean, consentedToAnalytics: boolean) => void;
  }
}
