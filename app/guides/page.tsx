import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SiteHeader } from "@/components/SiteHeader";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Travel Guides: Cheap Flights, Booking Tips and Routes",
  description:
    "FlightHub Travel Guides: how to find cheap flights, when to book, baggage rules and route guides for Lagos, Abuja, London, Dubai and more.",
  alternates: { canonical: "/guides" },
};

function GuideCard({ guide }: { guide: (typeof GUIDES)[number] }) {
  return (
    <Link className="guide-card" href={`/guides/${guide.slug}`}>
      <span className="guide-card-meta">
        <Clock3 /> {guide.readMinutes} min read
      </span>
      <h2>{guide.title}</h2>
      <p>{guide.description}</p>
      <b>
        Read guide <ArrowRight />
      </b>
    </Link>
  );
}

export default function GuidesPage() {
  const firstRow = GUIDES.slice(0, 3);
  const rest = GUIDES.slice(3);
  return (
    <main>
      <SiteHeader active="guides" />
      <div className="ad-wrap ad-wrap-top">
        <AdSlot slotId="top" />
      </div>
      <div className="guides-page">
        <header className="guides-hero">
          <p className="eyebrow">FlightHub Travel Guides</p>
          <h1>Fly smarter, pay less</h1>
          <p>
            Practical advice on finding cheap flights, choosing when to book,
            packing within your baggage allowance and planning popular routes
            from Nigeria and beyond.
          </p>
        </header>
        <div className="guide-grid">
          {firstRow.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
        <div className="ad-wrap ad-wrap-mid">
          <AdSlot slotId="mid" />
        </div>
        <div className="guide-grid">
          {rest.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </div>
      <div className="ad-wrap ad-wrap-footer">
        <AdSlot slotId="footer" />
      </div>
    </main>
  );
}
