import Link from "next/link";
import { Plane } from "lucide-react";

type NavItem = "flights" | "guides" | "contact";

export function SiteHeader({ active, children }: { active?: NavItem; children?: React.ReactNode }) {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="FlightHub home">
        <span>
          <Plane />
        </span>
        flighthub
      </Link>
      <nav aria-label="Primary">
        <Link className={active === "flights" ? "active" : undefined} href="/">
          Flights
        </Link>
        <Link href="/#results">Cheap fares</Link>
        <Link className={active === "guides" ? "active" : undefined} href="/guides">
          Travel Guides
        </Link>
        <Link className={active === "contact" ? "active" : undefined} href="/contact">
          Contact
        </Link>
      </nav>
      <div className="header-tools">{children}</div>
    </header>
  );
}
