import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock3, Search } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SiteHeader } from "@/components/SiteHeader";
import { GUIDES, getGuide, type GuideSection } from "@/lib/guides";
import { siteConfig } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  const path = `/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      url: path,
      modifiedTime: guide.updated,
    },
  };
}

function Section({ section }: { section: GuideSection }) {
  const List = section.ordered ? "ol" : "ul";
  return (
    <section>
      <h2>{section.heading}</h2>
      {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
      {section.list && (
        <List>
          {section.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      )}
    </section>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${value}T00:00:00Z`),
  );
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();

  // Mid-article ad goes halfway through the sections.
  const split = Math.ceil(guide.sections.length / 2);
  const searchHref = `/?from=${guide.route.from}&to=${guide.route.to}#search`;
  const related = GUIDES.filter((other) => other.slug !== guide.slug).slice(0, 3);
  const url = `${siteConfig.url}/guides/${guide.slug}`;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      dateModified: guide.updated,
      mainEntityOfPage: url,
      publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Travel Guides", item: `${siteConfig.url}/guides` },
        { "@type": "ListItem", position: 3, name: guide.title, item: url },
      ],
    },
  ];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader active="guides" />
      <div className="ad-wrap ad-wrap-top">
        <AdSlot slotId="top" />
      </div>
      <article className="guide-article">
        <nav className="guide-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/guides">Travel Guides</Link>
        </nav>
        <header className="guide-header">
          <h1>{guide.title}</h1>
          <p className="guide-meta">
            <Clock3 /> {guide.readMinutes} min read · Updated {formatDate(guide.updated)}
          </p>
        </header>
        <div className="guide-body">
          {guide.intro.map((text) => (
            <p key={text} className="guide-intro">
              {text}
            </p>
          ))}
          {guide.sections.slice(0, split).map((section) => (
            <Section key={section.heading} section={section} />
          ))}
        </div>
        <div className="ad-wrap ad-wrap-mid">
          <AdSlot slotId="mid" />
        </div>
        <div className="guide-body">
          {guide.sections.slice(split).map((section) => (
            <Section key={section.heading} section={section} />
          ))}
          <section className="guide-faq">
            <h2>Frequently asked questions</h2>
            {guide.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </section>
          <Link className="guide-cta" href={searchHref}>
            <Search /> {guide.route.label}
          </Link>
        </div>
        <aside className="guide-related" aria-labelledby="related-heading">
          <h2 id="related-heading">More Travel Guides</h2>
          <div>
            {related.map((other) => (
              <Link key={other.slug} href={`/guides/${other.slug}`}>
                <strong>{other.title}</strong>
                <span>
                  Read guide <ArrowRight />
                </span>
              </Link>
            ))}
          </div>
        </aside>
      </article>
      <div className="ad-wrap ad-wrap-footer">
        <AdSlot slotId="footer" />
      </div>
    </main>
  );
}
