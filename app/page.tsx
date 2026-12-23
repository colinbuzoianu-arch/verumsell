import Link from "next/link";
import FlagshipIndex, { type Flagship } from "../components/FlagshipIndex";

const FLAGSHIPS: Flagship[] = [
  {
    slug: "buzomed",
    name: "Buzomed",
    forWhom: "Occupational medicine practices",
    headline: "Runs an occupational medicine practice end to end.",
    summary:
      "Companies, workplaces and employees; examinations that fill the official forms; signed fișe de aptitudine, recalls, reports and invoicing — plus a portal where each client company's HR sees its own compliance.",
    points: [
      "Fills the official HG 355/2007 forms from one guided examination",
      "Recalls and a 30/60/90-day compliance forecast per company",
      "HR portal for client companies, with no clinical detail",
    ],
    status: { kind: "live", label: "In daily use in Romania" },
    accent: "var(--buzomed)",
    logo: "/brand/buzomed-mark.png",
    href: "/work/buzomed",
  },
  {
    slug: "ged",
    name: "GED",
    forWhom: "EHS and HR managers",
    headline: "Keeps every safety deadline in the green.",
    summary:
      "Training certificates, PPE, equipment inspections, fire and electrical checks, permits: one register that reminds the right person before anything lapses, and hands the inspector a complete pack.",
    points: [
      "Reminders at 60, 30 and 7 days, with escalation if a date slips",
      "Inspection pack with every certificate in one download",
      "Fully in Romanian, German or English",
    ],
    status: { kind: "live", label: "Live in Romania and DACH" },
    accent: "var(--ged-green)",
    logo: "/brand/ged-mark.svg",
    href: "/work/ged",
  },
  {
    slug: "statura-labs-dynamics",
    name: "Statura Labs Dynamics",
    forWhom: "Safety officers in Austria, Germany, Switzerland",
    headline: "Occupational safety and environmental protection in one platform.",
    summary:
      "Risk assessment, hazardous substances, instructions, inspections, incidents, measures and a legal register — with law, terminology and documents that follow the country each site is in.",
    points: [
      "Evaluierung and risk assessment across every hazard category",
      "Hazardous-substance register and Betriebsanweisungen",
      "Generated SGD, AWK and incident notifications, archived tamper-evident",
    ],
    status: { kind: "pilot", label: "With pilot partners in DACH" },
    accent: "var(--sld-steel)",
    logo: "/brand/statura_logo_on_light.png",
    href: "/work/statura-labs-dynamics",
  },
  {
    slug: "custos",
    name: "Custos",
    forWhom: "Teams running AI agents",
    headline: "Control over what AI agents are allowed to do.",
    summary:
      "Custos sits between a company's AI agents and the tools they use. Every call is identified, checked against policy and logged — then allowed, blocked or held for a person to approve.",
    points: [
      "Default-deny policies, versioned and checked before they go live",
      "Risky actions wait for a named person to approve them",
      "Audit log that proves it was not edited",
    ],
    status: { kind: "dev", label: "In development" },
    accent: "var(--custos-rust)",
    logo: "/brand/custos-mark.svg",
    href: "/work/custos",
  },
  {
    slug: "verumcrew",
    name: "Verumcrew",
    forWhom: "Studios, freelancers and small companies",
    headline: "Your own AI sales team, looking for new B2B clients.",
    summary:
      "Good work rarely brings the next client by itself. Verumcrew keeps winning new business going in the background, so a small company can grow its customer base without putting its real work on hold.",
    points: [
      "Looking for clients every week, also in the busy ones",
      "Nothing is said in your name until you agree",
      "Openly AI, with a real person behind it: you",
    ],
    status: { kind: "live", label: "Live, by invitation" },
    accent: "var(--verumcrew)",
    logo: "/brand/verumcrew-mark.svg",
    href: "/work/verumcrew",
    site: { label: "Visit verumcrew.com", href: "https://verumcrew.com" },
  },
];

const MORE = [
  { name: "WLS", desc: "An independent publication on AI governance, in English, Romanian and German.", href: "https://worldlegalservice.com", external: true, accent: "var(--wls-gold)", status: { kind: "live", label: "Live" } },
  { name: "Vivo", desc: "A structured homeopathic intake that works only from vetted sources.", href: "/work/vivo", accent: "var(--vivo)", status: { kind: "live", label: "Live" } },
  { name: "Studiu BAC", desc: "Bacalaureat preparation with progress you have to earn.", href: "/work/studiu-bac", accent: "var(--studiu-blue)", status: { kind: "dev", label: "In development" } },
  { name: "Sales Trainer", desc: "Rehearse a difficult sales conversation and get feedback on it.", href: "/work/sales-trainer", accent: "var(--salestraining)", status: { kind: "dev", label: "In development" } },
] as const;

export default function Home() {
  return (
    <>
      {/* ─────────── HERO ─────────── */}
      <section className="wrap hero">
        <h1 className="hero-title" aria-label="Software built on real expertise.">
          <span className="hero-line" aria-hidden>
            <span className="hero-word">Software built{" "}</span>
            <span className="hero-bar" />
          </span>
          <span className="hero-line hero-line-2" aria-hidden>
            <span className="hero-bar" />
            <span className="hero-word">on real expertise.</span>
          </span>
        </h1>

        <div className="hero-foot">
          <div>
            <p className="lede">
              Verumsell builds software for the parts of running a company you can&apos;t leave to chance:
              occupational medicine, workplace safety, compliance deadlines, control over AI agents, and
              finding new B2B clients with an AI sales team. Each product starts from how the work is really
              done and what the law really asks for.
            </p>
            <div className="hero-actions">
              <Link href="#products" className="btn">
                See the products
                <span className="bar" aria-hidden />
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                Ask for a demo
              </Link>
            </div>
          </div>

          <dl className="facts">
            <dt>Markets</dt>
            <dd>Romania, Austria, Germany, Switzerland</dd>
            <dt>Languages</dt>
            <dd>Romanian, German, English</dd>
            <dt>Hosting</dt>
            <dd>EU, GDPR by design</dd>
            <dt>Based in</dt>
            <dd>Timișoara, Romania</dd>
          </dl>
        </div>
      </section>

      {/* ─────────── FLAGSHIP PRODUCTS ─────────── */}
      <section id="products" className="flagship" style={{ scrollMarginTop: 64 }}>
        <div className="wrap">
          <div className="flagship-head">
            <h2 className="h-section">Five products for work that can&apos;t go wrong.</h2>
            <p>
              Four are built around the duties, controls and inspections a company has to answer for. The
              fifth looks after what keeps a small company going: its next clients.
            </p>
          </div>
          <FlagshipIndex items={FLAGSHIPS} />
        </div>
      </section>

      {/* ─────────── EXPERTISE ─────────── */}
      <section className="wrap expertise">
        <div className="expertise-grid">
          <figure className="portrait">
            <img src="/brand/colin-portrait.jpg" alt="Colin Buzoianu" />
            <figcaption>Colin Buzoianu, founder</figcaption>
          </figure>

          <div>
            <h2 className="h-section">The expertise comes first. The software follows.</h2>
            <div className="prose" style={{ marginTop: 16 }}>
              <p>
                Verumsell is run by Colin Buzoianu from Timișoara. Before building software he spent
                more than a decade in enterprise IT service management and years in occupational health
                and safety — the two fields these products come from.
              </p>
              <p>
                That is why the products are shaped with the people who use them: the examination sheets
                in Buzomed were rebuilt field by field until a practising doctor signed them off.
              </p>
            </div>

            <ul className="fields">
              <li>
                <strong>Health and safety</strong>
                <span>Workplace safety and occupational health, from the regulations to the daily paperwork.</span>
              </li>
              <li>
                <strong>Service management</strong>
                <span>Over ten years running enterprise IT services. ITIL 4 Foundation and Lean Six Sigma Yellow Belt.</span>
              </li>
              <li>
                <strong>Three languages</strong>
                <span>Romanian, German and English — so products are built for Romania and DACH from day one.</span>
              </li>
            </ul>

            <p style={{ marginTop: 20 }}>
              <Link href="/about" className="link">More about the studio</Link>
            </p>
          </div>
        </div>
      </section>

      {/* ─────────── MORE WORK ─────────── */}
      <section className="wrap more rule-top">
        <div className="more-head">
          <h2 className="h-section" style={{ fontSize: "clamp(20px, 2vw, 26px)" }}>Also from the studio</h2>
          <Link href="/work" className="link">All products</Link>
        </div>
        <ul className="more-list">
          {MORE.map((m) => {
            const inner = (
              <>
                <i aria-hidden />
                <strong>{m.name}</strong>
                <span className="desc">{m.desc}</span>
                <span className="status" data-s={m.status.kind}>{m.status.label}</span>
              </>
            );
            return (
              <li key={m.name}>
                {"external" in m && m.external ? (
                  <a className="more-row" href={m.href} target="_blank" rel="noreferrer" style={{ ["--accent" as string]: m.accent }}>
                    {inner}
                  </a>
                ) : (
                  <Link className="more-row" href={m.href} style={{ ["--accent" as string]: m.accent }}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* ─────────── CTA ─────────── */}
      <section className="wrap cta">
        <div className="cta-inner">
          <div>
            <h2 className="h-section">See a product in a live demo.</h2>
            <p className="lede" style={{ marginTop: 12 }}>
              Demos, pilot projects and licences are arranged directly with Colin.
            </p>
          </div>
          <div>
            <p className="small" style={{ marginBottom: 8 }}>Write to</p>
            <a className="cta-mail link" href="mailto:colinbuzoianu@verumsell.com">
              colinbuzoianu@verumsell.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
