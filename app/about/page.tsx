import Link from "next/link";

export const metadata = {
  title: "About — Verumsell",
  description:
    "Verumsell SRL is a software studio in Timișoara building compliance and safety software for Romania and the DACH region.",
};

const FIELDS = [
  {
    title: "Occupational health and safety",
    desc: "Years inside workplace safety and occupational health — the regulations, the inspections and the paperwork. It is the ground Buzomed, GED and Statura Labs Dynamics stand on.",
  },
  {
    title: "IT service management",
    desc: "More than a decade in enterprise IT services, with ITIL 4 Foundation and Lean Six Sigma Yellow Belt. It shows in how the products are run: audit trails, access control, reliability over features.",
  },
  {
    title: "Training",
    desc: "Years of designing and delivering corporate training. It shapes how the products explain themselves — and why the education products make you earn your progress.",
  },
  {
    title: "Acting",
    desc: "Formal training at the German State Theatre in Timișoara. Less obvious, but useful: it is how you learn to listen to the person in front of you before you speak.",
  },
];

const PRINCIPLES = [
  {
    title: "Start from the duty, not the technology",
    desc: "Each product begins with a legal obligation and the people who carry it out. AI is used where it saves real work — reading a certificate, drafting a report — and never as the point.",
  },
  {
    title: "Build it with the people who use it",
    desc: "Forms and flows are checked against how practitioners actually work. When a doctor says a field is wrong, the field changes.",
  },
  {
    title: "Hold as little personal data as possible",
    desc: "Data stays in the EU, access is role-based and logged, and products are designed so that sensitive data is either encrypted, kept apart, or not collected at all.",
  },
  {
    title: "Country by country",
    desc: "Romanian, Austrian, German and Swiss rules differ. The products follow the law of the place they are used in, in its own language.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="wrap page-head">
        <div className="kicker">
          <span className="bar" aria-hidden />
          About
        </div>
        <h1 className="page-title">A small studio for regulated work.</h1>
        <p className="lede">
          Verumsell SRL is a software company in Timișoara, Romania. It builds products for occupational
          medicine, workplace safety, compliance and AI governance, for companies in Romania and the DACH
          region.
        </p>
      </section>

      <section className="wrap sec rule-top">
        <div className="expertise-grid">
          <figure className="portrait">
            <img src="/brand/colin-portrait.jpg" alt="Colin Buzoianu" />
            <figcaption>Colin Buzoianu, founder</figcaption>
          </figure>
          <div>
            <h2 className="h-section">Who builds it</h2>
            <div className="prose" style={{ marginTop: 28 }}>
              <p>
                Verumsell is run by Colin Buzoianu, who works in Romanian, German and English — which is why
                the products are built for Romania and the DACH region from the start.
              </p>
              <p>
                Verumsell started in sales training. Today it does one thing: software in which the
                expertise is the product. Each product is designed, written and run by Colin, with AI as
                part of the build and the people who use the product as part of the review.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap sec rule-top">
        <div className="sec-grid">
          <h2>Where the expertise comes from</h2>
          <ul className="def-list">
            {FIELDS.map((f) => (
              <li key={f.title}>
                <strong>{f.title}</strong>
                <span>{f.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap sec rule-top">
        <div className="sec-grid">
          <h2>How the products are made</h2>
          <ul className="def-list">
            {PRINCIPLES.map((f) => (
              <li key={f.title}>
                <strong>{f.title}</strong>
                <span>{f.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="company" className="wrap sec rule-top">
        <div className="sec-grid">
          <h2>Company</h2>
          <ul className="def-list">
            <li><strong>Name</strong><span>Verumsell SRL</span></li>
            <li><strong>Registered office</strong><span>Bvd. 16 Decembrie 1989, nr. 11, 300200 Timișoara, Romania</span></li>
            <li><strong>CUI</strong><span>51132090</span></li>
            <li><strong>Trade register</strong><span>J2025002367001</span></li>
            <li><strong>Hosting</strong><span>European Union</span></li>
          </ul>
        </div>
      </section>

      <section className="wrap cta">
        <div className="cta-inner">
          <h2 className="h-section">Have a problem that needs an expert behind the software?</h2>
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
