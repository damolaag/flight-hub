import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { LegalPage } from "@/components/LegalPage";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with FlightHub about the website, our Travel Guides, advertising or partnerships.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const email = siteConfig.contactEmail;
  return (
    <LegalPage title="Contact Us" active="contact">
      <p className="guide-intro">
        We&apos;d love to hear from you. Email us and we&apos;ll usually reply within two
        working days.
      </p>
      <a className="contact-email" href={`mailto:${email}`}>
        <Mail /> {email}
      </a>

      <div className="contact-cards">
        <div>
          <h2>Feedback and corrections</h2>
          <p>
            Spotted an error in a guide or a problem with the site? Tell us the page and
            what you saw.
          </p>
        </div>
        <div>
          <h2>Advertising and partnerships</h2>
          <p>
            Interested in advertising on FlightHub or working with us? Email us with
            details of your proposal.
          </p>
        </div>
        <div>
          <h2>Privacy requests</h2>
          <p>
            To ask about your data or make a privacy request, email us and see our{" "}
            <Link href="/privacy">Privacy Policy</Link>.
          </p>
        </div>
        <div>
          <h2>Bookings and refunds</h2>
          <p>
            FlightHub doesn&apos;t sell tickets. For changes, cancellations, refunds or
            baggage questions, contact the airline or provider you booked with.
          </p>
        </div>
      </div>
    </LegalPage>
  );
}
