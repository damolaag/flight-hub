import Link from "next/link";
import { Plane } from "lucide-react";
import { GUIDES } from "@/lib/guides";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="support">
      <div className="footer-inner">
        <div className="footer-brand">
          <span>
            <Plane /> flighthub
          </span>
          <p>
            Compare available fares on FlightHub, then complete your booking
            securely with the airline or travel provider.
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <div>
            <strong>Flights</strong>
            <Link href="/">Search flights</Link>
            <Link href="/#results">Cheap fares</Link>
          </div>
          <div>
            <strong>Travel Guides</strong>
            {GUIDES.map((guide) => (
              <Link key={guide.slug} href={`/guides/${guide.slug}`}>
                {guide.shortTitle}
              </Link>
            ))}
            <Link href="/guides">All guides</Link>
          </div>
          <div>
            <strong>Company</strong>
            <Link href="/contact">Contact us</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
          </div>
        </nav>
      </div>
      <p className="footer-bottom">
        © {new Date().getFullYear()} FlightHub. Fares shown are estimates;
        the airline or provider confirms the final price.
      </p>
    </footer>
  );
}
