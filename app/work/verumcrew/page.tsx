import type { Metadata } from "next";
import Link from "next/link";

/**
 * Verumcrew's page. It says what a client gains and leaves out how the product works
 * (no features, steps, screenshots or prices): that is kept for the first call.
 */

const URL = "https://www.verumsell.com/work/verumcrew";
const SITE = "https://verumcrew.com";
const TITLE = "Verumcrew: AI sales team for B2B customer acquisition | Verumsell";
const DESCRIPTION =
  "Verumcrew is an AI sales team that helps studios, freelancers and small companies find new B2B clients and build a steady customer base. Built by Verumsell.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Verumsell",
    type: "website",
    images: [{ url: "/brand/verumcrew-og.png", width: 1200, height: 630, alt: "Verumcrew" }],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Verumcrew",
      url: SITE,
      description: DESCRIPTION,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: ["en", "ro", "de"],
      publisher: { "@type": "Organization", name: "Verumsell SRL", url: "https://www.verumsell.com" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Products", item: "https://www.verumsell.com/work" },
        { "@type": "ListItem", position: 2, name: "Verumcrew", item: URL },
      ],
    },
  ],
};

const AUDIENCES = [
  "Software studios that want the next project agreed before this one ships",
  "Design and branding studios with a wish list of clients",
  "Marketing agencies that never get round to their own marketing",
  "Consultants and trainers who live from recommendations",
  "Accountants and other B2B services ready to grow at their own pace",
  "Freelancers and one-person companies who do everything themselves",
];

const PROMISES = [
  { heading: "You have the last word", body: "Nothing goes out in your name before you have agreed to it." },
  { heading: "Honest about being AI", body: "The people it meets know they are hearing from AI, and that you are the person behind it." },
  { heading: "European by design", body: "Rules on contact and personal data were part of the product from the first day." },
];

export default function VerumcrewPage() {
  return (
    <div style={{ ["--accent" as string]: "var(--verumcrew)" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <div className="p-hero-band" aria-hidden />

      <section className="wrap p-hero">
        <Link href="/work" className="p-back">All products</Link>
        <div className="p-meta">
          <span>Customer Acquisition</span>
          <span className="status" data-s="live">Live, by invitation</span>
        </div>
        <div className="p-title-row">
          <h1 className="p-title">Verumcrew</h1>
          <img className="p-logo" src="/brand/verumcrew-mark.svg" alt="" aria-hidden />
        </div>
        <p className="p-tagline">An AI sales team that finds new B2B clients while you do your best work.</p>
        <div className="hero-actions">
          <a className="btn" href={SITE} target="_blank" rel="noopener">
            Visit verumcrew.com
            <span className="bar" aria-hidden />
          </a>
        </div>
      </section>

      <section className="wrap p-section rule-top">
        <div className="p-grid">
          <h2>Why it exists</h2>
          <div className="prose" style={{ fontSize: "clamp(19px, 1.7vw, 22px)", maxWidth: "62ch" }}>
            <p>
              Small companies tend to look for customers when the work runs out, which is the worst moment to
              start. When there is plenty of work, nobody has the time.
            </p>
            <p>
              Verumcrew keeps customer acquisition going through both. It learns what you offer and who you like
              working for, and builds your client base week after week. The conversations that matter stay with you.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap p-section rule-top">
        <div className="p-grid">
          <h2>Who it is for</h2>
          <div>
            <p className="p-audience">
              People who are good at their work, sell to other businesses, and have no sales department to
              bring in B2B leads.
            </p>
            <ul className="p-cap">
              {AUDIENCES.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="m-dark">
        <div className="wrap m-problems">
          <h2 className="h-section">Your good name stays yours.</h2>
          <ul>
            {PROMISES.map((p) => (
              <li key={p.heading}>
                <strong>{p.heading}</strong>
                <span>{p.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap cta">
        <div className="cta-inner">
          <div>
            <h2 className="h-section">Find out what a crew could do for you.</h2>
            <p className="lede" style={{ marginTop: 20 }}>
              Every crew is set up by hand around one business, so Verumcrew is by invitation. Requests are read
              personally.
            </p>
          </div>
          <div className="hero-actions" style={{ marginTop: 0 }}>
            <a className="btn" href={`${SITE}/#invitation`} target="_blank" rel="noopener">
              Request an invitation
              <span className="bar" aria-hidden />
            </a>
            <Link className="btn btn-ghost" href="/work">All products</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
