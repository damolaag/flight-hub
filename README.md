# FlightHub Flight Search

FlightHub is a responsive flight-comparison product focused on surfacing cheap fares and sending travellers to airlines or travel providers to complete booking. It supports local Nigerian and international airports, one-way and round-trip searches, traveller and cabin pricing, market-aware currencies, filters, sorting, expandable fare details, and reserved advertising inventory.

## Stack

- Next.js 16 + React 19 + TypeScript, built as a static export (`out/`)
- Hosted on Cloudflare Workers (static assets only, see `wrangler.jsonc`)
- Flight search runs in the browser from deterministic sample data in `lib/flights.ts`
- Travel Guides at `/guides`, content in `lib/guides.ts`
- Google Ad Manager placements in `lib/ads.ts`, slot handling in `components/AdSlot.tsx`, `components/AnchorAd.tsx` and `app/layout.tsx`

## Run locally

Requirements: Node.js 22.13+.

```bash
npm install
npm run dev
```

To build and serve the production site the way Cloudflare does:

```bash
npm run preview
```

## Deploy

`npm run deploy` builds the site and uploads it with Wrangler. Cloudflare Workers Builds can also deploy from GitHub on every push: build command `npm run build`, deploy command `npx wrangler deploy`.

## Search

The home page reads `?from=` and `?to=` IATA codes, e.g. `/?from=LOS&to=LHR`, which the guides use for their search buttons. Flight options are generated deterministically from the route and dates, so any airport pair in `lib/flights.ts` works without external services.

## Assumptions

- Base prices are mock USD fares converted for the selected market, not live bookable fares.
- Times are rendered in UTC for consistency in this demonstration.
- Traveller counts and cabin class update the displayed party total; booking and payment remain outside FlightHub.
- FlightHub does not collect or store profile or account data in this version.
- The generated inventory is isolated in `searchFlights()` so it can later be replaced with a live flight provider (for example behind a Worker at `/api/flights`).
