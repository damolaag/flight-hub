import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { SiteHeader } from "@/components/SiteHeader";

// Shared layout for the Privacy, Terms and Contact pages. They carry the top
// banner and the footer slot like every other page; the bottom anchor comes
// from the root layout.
export function LegalPage({
  title,
  updated,
  active,
  children,
}: {
  title: string;
  updated?: string;
  active?: "contact";
  children: React.ReactNode;
}) {
  return (
    <main>
      <SiteHeader active={active} />
      <div className="ad-wrap ad-wrap-top">
        <AdSlot slotId="top" />
      </div>
      <article className="guide-article legal-page">
        <nav className="guide-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / {title}
        </nav>
        <header className="guide-header">
          <h1>{title}</h1>
          {updated && <p className="guide-meta">Last updated {updated}</p>}
        </header>
        <div className="guide-body">{children}</div>
      </article>
      <div className="ad-wrap ad-wrap-footer">
        <AdSlot slotId="footer" />
      </div>
    </main>
  );
}
