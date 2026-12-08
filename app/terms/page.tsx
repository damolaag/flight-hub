import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms that apply when you use FlightHub's flight comparison and Travel Guides.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  const email = siteConfig.contactEmail;
  return (
    <LegalPage title="Terms of Use" updated={siteConfig.legalUpdated}>
      <p className="guide-intro">
        These terms apply to your use of flight-hub.net (&quot;FlightHub&quot;, &quot;we&quot;,
        &quot;us&quot;). By using the website you agree to them. If you do not agree, please do
        not use the site.
      </p>

      <h2>What FlightHub does</h2>
      <p>
        FlightHub helps you compare flight options and read travel guides. We are not an
        airline or a travel agent. We do not sell tickets, take bookings or handle
        payments. When you choose a fare, you are sent to the airline or travel
        provider, and your booking is a contract between you and that provider under
        their terms.
      </p>

      <h2>Prices and flight information</h2>
      <ul>
        <li>
          Fares, schedules, durations and availability shown on FlightHub are estimates
          for comparison only. They may be out of date or differ from what the airline
          or provider offers.
        </li>
        <li>
          The final price, baggage allowance, fare rules and availability are set and
          confirmed by the airline or provider. Always check them before you pay.
        </li>
        <li>
          Prices shown in a local currency are converted for convenience and may not
          match the amount you are charged.
        </li>
      </ul>

      <h2>Travel Guides</h2>
      <p>
        Our guides are general information to help you plan. They are not professional,
        legal or immigration advice. Visa, entry and health requirements change, so
        always confirm them with official government sources and your airline before
        you travel.
      </p>

      <h2>Third-party websites and ads</h2>
      <p>
        FlightHub links to airlines, travel providers and other websites, and shows
        ads from third parties. We do not control and are not responsible for their
        content, products, services or privacy practices. Seeing an ad or a link on
        FlightHub is not an endorsement.
      </p>

      <h2>Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>use the site in a way that breaks any law;</li>
        <li>
          scrape, copy or resell FlightHub content or data in bulk, or use automated
          tools that put an unreasonable load on the site;
        </li>
        <li>
          interfere with the site&apos;s security or with the ads it shows, including
          generating fake clicks or impressions;
        </li>
        <li>try to access parts of the site or its systems that are not public.</li>
      </ul>

      <h2>Intellectual property</h2>
      <p>
        The FlightHub name, design, text and guides belong to us or our licensors. You
        may view and share links to our pages for personal, non-commercial use, but you
        may not republish our content without permission. Airline names and logos
        belong to their owners.
      </p>

      <h2>No warranty</h2>
      <p>
        FlightHub is provided &quot;as is&quot; and &quot;as available&quot;. We work to keep it accurate
        and running, but we do not promise that it will always be available, error-free
        or up to date.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent the law allows, FlightHub is not liable for any loss or
        damage arising from your use of the site, from relying on information shown on
        it, or from bookings, cancellations, delays, changes or disputes with an airline
        or travel provider. Nothing in these terms limits any rights you have that
        cannot be limited by law.
      </p>

      <h2>Privacy</h2>
      <p>
        Our <Link href="/privacy">Privacy Policy</Link> explains how we handle
        information, including cookies used for ads and analytics.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The date at the top of this page
        shows the latest version. Continuing to use the site after a change means you
        accept the updated terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </LegalPage>
  );
}
