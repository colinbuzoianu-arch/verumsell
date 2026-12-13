import Link from "next/link";

export const metadata = {
  title: "Journal — Verumsell",
  description: "Notes from the studio on AI products, expert systems, and product thinking.",
};

const POSTS = [
  {
    slug: "expert-systems-vs-wrappers",
    title: "Expert systems vs. AI wrappers",
    excerpt:
      "What separates a tool people pay for from a chatbot they forget about. The case for source-bounded AI.",
    date: "Coming soon",
    category: "Product thinking",
  },
  {
    slug: "earned-progress",
    title: "Earned progress: why we gate our education apps",
    excerpt:
      "How a quiz pass plus proof-of-work upload changes whether students actually learn — or just feel like they did.",
    date: "Coming soon",
    category: "Education",
  },
  {
    slug: "vivo-build-notes",
    title: "Building Vivo: notes on a clinical AI workflow",
    excerpt:
      "Forty years of homeopathic literature, a 35-question intake, and the source-approval model that keeps the AI honest.",
    date: "Coming soon",
    category: "Build notes",
  },
];

export default function JournalPage() {
  return (
    <>
      <section className="wrap page-head">
        <div className="kicker">
          <span className="bar" aria-hidden />
          Journal
        </div>
        <h1 className="page-title">Notes from the workbench.</h1>
        <p className="lede">
          Build notes and product thinking from the studio. New entries appear when there is something worth
          saying.
        </p>
      </section>

      <section className="wrap sec rule-top">
        <ul className="def-list" style={{ borderTop: 0 }}>
          {POSTS.map((p) => (
            <li key={p.slug} className="journal-li">
              <span className="small" style={{ fontFamily: "var(--font-sans)" }}>{p.category}</span>
              <div>
                <h2 style={{ fontSize: "clamp(22px, 2.4vw, 32px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: 10 }}>
                  {p.title}
                </h2>
                <p className="prose" style={{ fontSize: 17 }}>{p.excerpt}</p>
              </div>
              <span className="status" data-s="dev">{p.date}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap cta">
        <div className="cta-inner">
          <h2 className="h-section">Want to hear when the first one is out?</h2>
          <div>
            <Link className="btn" href="/contact">
              Get in touch
              <span className="bar" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
