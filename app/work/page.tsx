import Link from "next/link";
import { CATEGORIES, byCategory, type Product } from "../../lib/products";

export const metadata = {
  title: "Products — Verumsell",
  description:
    "Every Verumsell product: occupational medicine, workplace safety and compliance software, AI governance, an AI sales team for finding B2B clients, and the studio's other work.",
};

const DOMAIN_NOTES: Record<string, string> = {
  "Occupational Health": "Medicine, safety and compliance at work",
  "AI Governance": "Rules and controls for AI",
  "Customer Acquisition": "New clients for small companies",
  Education: "Exam preparation",
  "Health & Wellness": "Consultation tools",
  "Sales & Training": "Practice for professionals",
};

function statusOf(p: Product): { kind: "live" | "pilot" | "dev"; label: string } {
  if (p.slug === "statura-labs-dynamics") return { kind: "pilot", label: "Pilot partners" };
  if (p.status === "live") return { kind: "live", label: "Live" };
  if (p.status === "beta") return { kind: "pilot", label: "Beta" };
  return { kind: "dev", label: "In development" };
}

export default function WorkPage() {
  return (
    <>
      <section className="wrap page-head">
        <div className="kicker">
          <span className="bar" aria-hidden />
          Products
        </div>
        <h1 className="page-title">Everything the studio has built.</h1>
        <p className="lede">
          Grouped by the field each product serves. Compliance and safety software comes first; it is where
          most of the work goes.
        </p>
      </section>

      {CATEGORIES.map((cat) => {
        const items = byCategory(cat);
        if (items.length === 0) return null;
        return (
          <section key={cat} className="wrap domain">
            <div className="domain-grid">
              <h2>
                {cat}
                <small>{DOMAIN_NOTES[cat]}</small>
              </h2>
              <ul className="prod-list">
                {items.map((p) => {
                  const external = Boolean(p.external && p.url);
                  const s = statusOf(p);
                  const inner = (
                    <>
                      <i aria-hidden />
                      <div>
                        <h3>{p.name}</h3>
                        <p>{p.tagline}</p>
                      </div>
                      <span className="status" data-s={s.kind}>{s.label}</span>
                    </>
                  );
                  return (
                    <li key={p.slug}>
                      {external ? (
                        <a className="prod-row" href={p.url} target="_blank" rel="noreferrer" style={{ ["--accent" as string]: p.accent }}>
                          {inner}
                        </a>
                      ) : (
                        <Link className="prod-row" href={`/work/${p.slug}`} style={{ ["--accent" as string]: p.accent }}>
                          {inner}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        );
      })}
      <div style={{ height: 64 }} />
    </>
  );
}
