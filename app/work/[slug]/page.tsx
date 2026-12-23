import { notFound } from "next/navigation";
import Link from "next/link";
import { PRODUCTS, bySlug } from "../../../lib/products";

export function generateStaticParams() {
  return PRODUCTS
    .filter((p) => p.slug !== "buzomed" && p.slug !== "custos" && p.slug !== "verumcrew" && !p.external)
    .map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = bySlug(params.slug);
  if (!p) return {};

  const canonical = p.seo?.canonical ?? `https://www.verumsell.com/work/${p.slug}`;
  const title = p.seo?.title ?? `${p.name} — Verumsell`;
  const description = p.seo?.description ?? p.tagline;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      ...(p.seo?.ogLocale ? { locale: p.seo.ogLocale } : {}),
    },
  };
}

const STATUS: Record<string, { kind: "live" | "pilot" | "dev"; label: string }> = {
  live: { kind: "live", label: "Live" },
  beta: { kind: "pilot", label: "Beta" },
  "in-development": { kind: "dev", label: "In development" },
};

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = bySlug(params.slug);
  if (!p) notFound();

  const status =
    p.slug === "statura-labs-dynamics" ? { kind: "pilot" as const, label: "With pilot partners" } : STATUS[p.status];
  const others = PRODUCTS.filter((x) => x.slug !== p.slug && !x.external && x.category === p.category)
    .concat(PRODUCTS.filter((x) => x.slug !== p.slug && !x.external && x.category !== p.category))
    .slice(0, 3);
  const showLogo = p.logo && !p.logo.endsWith("wls-mark.png");

  return (
    <div style={{ ["--accent" as string]: p.accent }}>
      <div className="p-hero-band" aria-hidden />
      <section className="wrap p-hero">
        <Link href="/work" className="p-back">All products</Link>
        <div className="p-meta">
          <span>{p.category}</span>
          <span className="status" data-s={status.kind}>{status.label}</span>
          {p.subBrand && <span>Part of {p.subBrand}</span>}
        </div>
        <div className="p-title-row">
          <h1 className="p-title">{p.name}</h1>
          {showLogo && <img className="p-logo" src={p.logo} alt="" aria-hidden />}
        </div>
        <p className="p-tagline">{p.tagline}</p>
      </section>

      <section className="wrap p-section rule-top">
        <div className="p-grid">
          <h2>What it is</h2>
          <div className="prose" style={{ fontSize: "clamp(19px, 1.7vw, 22px)", maxWidth: "62ch" }}>
            <p>{p.description}</p>
          </div>
        </div>
      </section>

      {p.expertLayer !== "Coming soon." && (
        <section className="wrap p-section rule-top">
          <div className="p-grid">
            <h2>How it is built</h2>
            <div className="prose">
              <p>{p.expertLayer}</p>
            </div>
          </div>
        </section>
      )}

      <section className="wrap p-section rule-top">
        <div className="p-grid">
          <h2>What it does</h2>
          <div>
            <p className="small" style={{ marginBottom: 8 }}>Made for</p>
            <p className="p-audience">{p.audience}</p>
            <ul className="p-cap">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap cta">
        <div className="cta-inner">
          <h2 className="h-section">
            {p.status === "in-development" ? `Hear when ${p.name} is ready.` : `See ${p.name} for yourself.`}
          </h2>
          <div className="hero-actions" style={{ marginTop: 0 }}>
            {p.status !== "in-development" && p.url && (
              <a className="btn" href={p.url} target="_blank" rel="noreferrer">
                Visit {p.name.length > 14 ? "the website" : p.name}
                <span className="bar" aria-hidden />
              </a>
            )}
            <Link className={p.status === "in-development" ? "btn" : "btn btn-ghost"} href="/contact">
              {p.status === "in-development" ? "Get in touch" : "Ask for a demo"}
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap p-section rule-top">
        <h2 className="h-section" style={{ fontSize: "clamp(24px, 2.6vw, 34px)", marginBottom: 32 }}>More products</h2>
        <div className="p-more">
          {others.map((o) => (
            <Link key={o.slug} href={`/work/${o.slug}`} style={{ ["--accent" as string]: o.accent }}>
              <strong>{o.name}</strong>
              <span>{o.tagline}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
