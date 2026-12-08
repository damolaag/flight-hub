import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How FlightHub handles your information, including cookies, Google advertising and analytics, and the choices you have.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const email = siteConfig.contactEmail;
  return (
    <LegalPage title="Privacy Policy" updated={siteConfig.legalUpdated}>
      <p className="guide-intro">
        This policy explains what information FlightHub (&quot;we&quot;, &quot;us&quot;) collects when
        you visit flight-hub.net, how it is used, and the choices you have. FlightHub
        is a flight comparison and travel guide website. We do not sell flights,
        take bookings or take payments, and we do not ask you to create an account.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Searches.</strong> The airports, dates, number of travellers and cabin
          class you choose are processed in your own browser to show fare estimates.
          They are not sent to or stored on our servers.
        </li>
        <li>
          <strong>Technical data.</strong> Like every website, our hosting and security
          provider (Cloudflare) processes basic request information such as your IP
          address, browser type, pages requested and time of the visit, so the site
          can be delivered securely and protected from abuse.
        </li>
        <li>
          <strong>Messages you send us.</strong> If you email us, we receive your email
          address and whatever you include in the message, and use them only to reply.
        </li>
        <li>
          <strong>Cookies and similar technologies</strong> set by our advertising and
          analytics partners, described below.
        </li>
      </ul>

      <h2>Advertising and Google cookies</h2>
      <p>
        FlightHub is free to use because it shows ads. Ads are served by Google
        (through Google Ad Manager and Google AdSense) and by other advertising
        partners that work with Google.
      </p>
      <ul>
        <li>
          Third-party vendors, including Google, use cookies to serve ads based on your
          previous visits to this website or other websites.
        </li>
        <li>
          Google&apos;s use of advertising cookies enables it and its partners to serve
          ads to you based on your visits to this site and/or other sites on the
          internet.
        </li>
        <li>
          You can opt out of personalised advertising by visiting Google&apos;s{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
            Ads Settings
          </a>
          . You can also opt out of some third-party vendors&apos; use of cookies for
          personalised advertising at{" "}
          <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">
            aboutads.info/choices
          </a>{" "}
          or, in Europe,{" "}
          <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener noreferrer">
            youronlinechoices.eu
          </a>
          .
        </li>
        <li>
          Learn more about{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
          >
            how Google uses information from sites that use its services
          </a>
          .
        </li>
      </ul>
      <p>
        If you opt out, you will still see ads, but they will be less relevant to you.
      </p>

      <h2>Analytics</h2>
      <p>
        We may use Google Analytics to understand how visitors use FlightHub, for
        example which pages are popular and how people arrive at the site. Google
        Analytics uses cookies to collect information such as pages viewed, approximate
        location, device and browser type. We see this information in aggregate and do
        not use it to identify you. You can prevent Google Analytics from collecting
        your data with the{" "}
        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
          Google Analytics opt-out browser add-on
        </a>
        .
      </p>

      <h2>Visitors in the EEA, UK and Switzerland</h2>
      <p>
        If you visit from the European Economic Area, the United Kingdom or
        Switzerland, advertising and analytics cookies are switched off by default and
        are only used if you give consent through the consent message shown on the
        site. Until then, only non-personalised ads are requested. You can change or
        withdraw your consent at any time through that message. We rely on your consent
        for these cookies, and on our legitimate interest in running a secure website
        for technical data.
      </p>

      <h2>Managing cookies</h2>
      <p>
        Most browsers let you block or delete cookies in their settings. Blocking
        cookies does not stop the flight search or guides from working.
      </p>

      <h2>Links to airlines and other websites</h2>
      <p>
        When you choose a fare, we send you to the airline or travel provider to
        complete your booking. Those websites have their own privacy policies, and we
        are not responsible for how they handle your information. Please read their
        policies before you book.
      </p>

      <h2>How long we keep information</h2>
      <p>
        We do not keep search data. Emails are kept only as long as needed to deal
        with your request. Cookies set by our partners last for the periods set out in
        their own policies.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct or
        delete personal information about you, or to object to how it is used. To make
        a request, email us at <a href={`mailto:${email}`}>{email}</a>.
      </p>

      <h2>Children</h2>
      <p>
        FlightHub is not directed at children under 13, and we do not knowingly
        collect personal information from them.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy as the site or our partners change. The date at the
        top of this page shows when it was last updated.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Email <a href={`mailto:${email}`}>{email}</a> or
        visit our <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}
