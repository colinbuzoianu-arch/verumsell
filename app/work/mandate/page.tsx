import type { Metadata } from "next";
import Link from "next/link";
import MandateArchitectureDeepDive from "@/components/MandateArchitectureDeepDive";

export const metadata: Metadata = {
  title: "Mandate — runtime control for AI agents | Verumsell",
  description:
    "Mandate sits between a company's AI agents and the tools they use. Every call is identified, checked against policy, recorded, and then allowed, blocked or held for a person.",
  alternates: { canonical: "https://www.verumsell.com/work/mandate" },
  openGraph: {
    title: "Mandate — runtime control for AI agents",
    description:
      "Every call an AI agent makes is identified, checked against policy, recorded, and then allowed, blocked or held for a person.",
    url: "https://www.verumsell.com/work/mandate",
    type: "website",
  },
};

const DECISIONS: {
  time: string;
  agent: string;
  action: string;
  note: string;
  verdict: "ALLOW" | "HOLD" | "BLOCK";
}[] = [
  { time: "14:02:11", agent: "invoice-processor", action: "sap.read_invoice", note: "in scope · finance", verdict: "ALLOW" },
  { time: "14:02:12", agent: "invoice-processor", action: "sap.execute_payment", note: "needs approval from finance-lead", verdict: "HOLD" },
  { time: "14:02:15", agent: "support-agent", action: "crm.export_contacts", note: "4,112 records to an external domain", verdict: "BLOCK" },
  { time: "14:02:19", agent: "hr-assistant", action: "payroll.read_salaries", note: "outside agent scope", verdict: "BLOCK" },
  { time: "14:02:20", agent: "research-bot", action: "web.fetch", note: "public source", verdict: "ALLOW" },
  { time: "14:02:24", agent: "sales-copilot", action: "mail.send", note: "contains IBAN and personal ID number", verdict: "BLOCK" },
];

const PROBLEMS = [
  {
    heading: "Agents act with real credentials.",
    body: "They read mailboxes, query ERPs and call payment APIs using tokens a person handed them once and forgot.",
  },
  {
    heading: "Nobody signed off on the scope.",
    body: "An agent built for invoices can often reach payroll too. The permission model was designed for people, not software that acts at machine speed.",
  },
  {
    heading: "Logs arrive after the damage.",
    body: "Monitoring tells you what an agent did yesterday. Mandate decides what it may do in the next millisecond.",
  },
];

const CAPABILITIES = [
  { heading: "Identity for every agent", body: "Each agent gets its own short-lived credentials, a named owner and an expiry date. No more shared API keys." },
  { heading: "Policy as code", body: "Least-privilege rules in Cedar, versioned in Git and checked for gaps before they go live." },
  { heading: "Content inspection", body: "Personal data, secrets, IBANs and bulk exports are caught in the request itself, not in a weekly report." },
  { heading: "Human approval", body: "Risky actions pause and wait for a named person to approve them in the dashboard, in Slack or in Teams." },
  { heading: "Tamper-evident audit", body: "Every decision is hash-chained and signed, so the log can prove it has not been edited." },
  { heading: "Fast enough to forget", body: "Built in Rust to add only a few milliseconds per call. Self-hosted or in our EU cloud." },
];

const COMPLIANCE = [
  { name: "EU AI Act", body: "Human oversight and automatic record-keeping, built into every agent action rather than written into a policy document." },
  { name: "NIS2", body: "Access control and least privilege for non-human identities, with evidence you can export for audits and customer questionnaires." },
  { name: "GDPR", body: "Personal data is detected before it leaves. Self-host it, or use our control plane hosted in Frankfurt." },
];

export default function MandatePage() {
  return (
    <div className="mandate" style={{ ["--accent" as string]: "var(--mandate-rust)" }}>
      <div className="p-hero-band" aria-hidden />

      {/* ── HERO ── */}
      <section className="wrap p-hero">
        <Link href="/work" className="p-back">All products</Link>
        <div className="m-hero-grid">
          <div>
            <div className="p-meta">
              <span>AI Governance</span>
              <span className="status" data-s="dev">In development</span>
            </div>
            <h1 className="p-title">Mandate</h1>
            <p className="p-tagline">Every agent gets a badge. Every action gets checked.</p>
            <p className="prose" style={{ marginTop: 20, maxWidth: "48ch" }}>
              Mandate sits between your AI agents and the tools they use. Each call is identified, checked
              against your policy, recorded, and then allowed, blocked or held for a person — before it
              happens, not after.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn">
                Become a design partner
                <span className="bar" aria-hidden />
              </Link>
              <a href="#how" className="btn btn-ghost">See how it works</a>
            </div>
          </div>

          <figure className="m-stream" aria-label="Illustrative stream of Mandate decisions">
            <div className="m-stream-head">
              <span>mandate · live decisions</span>
              <span>tenant: acme-gmbh</span>
            </div>
            <ol>
              {DECISIONS.map((d) => (
                <li key={d.time}>
                  <span className="m-time">{d.time}</span>
                  <span className="m-call">
                    <span><b>{d.agent}</b> <i aria-hidden>→</i> {d.action}</span>
                    <small>{d.note}</small>
                  </span>
                  <span className="m-verdict" data-v={d.verdict}>{d.verdict}</span>
                </li>
              ))}
            </ol>
            <figcaption>Illustrative event stream</figcaption>
          </figure>
        </div>
      </section>

      {/* ── THE PROBLEM ── */}
      <section className="m-dark">
        <div className="wrap m-problems">
          <h2 className="h-section" style={{ color: "var(--paper)" }}>Agents already act inside your company.</h2>
          <ul>
            {PROBLEMS.map((p) => (
              <li key={p.heading}>
                <strong>{p.heading}</strong>
                <span>{p.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" className="wrap p-section" style={{ scrollMarginTop: 72 }}>
        <div className="p-grid" style={{ marginBottom: 48 }}>
          <h2>How it works</h2>
          <div>
            <p className="h-section" style={{ fontSize: "clamp(26px, 3vw, 40px)", maxWidth: "22ch" }}>
              One checkpoint on the path every agent already takes.
            </p>
            <p className="prose" style={{ marginTop: 16 }}>
              Agents reach tools through MCP servers and APIs. Point them at Mandate instead, and every call
              passes four steps in a few milliseconds.
            </p>
          </div>
        </div>

        <div className="m-flow">
          <div className="m-flow-side">
            <p className="small">Your agents</p>
            {["Claude & Copilot agents", "In-house agents", "Automation workflows"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="m-flow-core">
            <div className="m-flow-core-head">
              <strong>Mandate gateway</strong>
              <span>single Rust binary</span>
            </div>
            <ol>
              {[
                ["Identify", "Which agent, whose, with what token"],
                ["Decide", "Policy check: allow, block or hold"],
                ["Inspect", "Personal data, secrets, bulk exports"],
                ["Record", "Signed, tamper-evident audit entry"],
              ].map(([label, desc], i) => (
                <li key={label}>
                  <b>{i + 1}. {label}</b>
                  <span>{desc}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="m-flow-side">
            <p className="small">Your tools and data</p>
            {["MCP servers", "SaaS & ERP APIs", "Databases & LLM providers"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>

        <MandateArchitectureDeepDive />
      </section>

      {/* ── CAPABILITIES ── */}
      <section className="wrap p-section rule-top">
        <div className="p-grid">
          <h2>Zero trust, applied to the workers you didn&apos;t hire</h2>
          <ul className="def-list">
            {CAPABILITIES.map((c) => (
              <li key={c.heading}>
                <strong>{c.heading}</strong>
                <span>{c.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── POLICIES ── */}
      <section id="policy" className="wrap p-section rule-top">
        <div className="p-grid" style={{ marginBottom: 40 }}>
          <h2>Policies</h2>
          <div>
            <p className="h-section" style={{ fontSize: "clamp(26px, 3vw, 40px)", maxWidth: "22ch" }}>
              Write the rule once. It holds on every call.
            </p>
            <p className="prose" style={{ marginTop: 16 }}>
              Each agent has a passport: an owner, a scope and an expiry. Policies are written in Cedar, a
              language built for authorization that can be checked mathematically, so you can prove that no
              agent can ever reach payroll.
            </p>
          </div>
        </div>

        <div className="m-policy">
          <article className="m-passport">
            <div className="m-passport-top">
              <div>
                <p className="small">Agent passport</p>
                <strong>InvoiceProcessor</strong>
              </div>
              <span className="status" data-s="live">Active</span>
            </div>
            <dl>
              <dt>Owner</dt><dd>Finance, finance-lead</dd>
              <dt>Identity</dt><dd><code>finance-bot-17</code></dd>
              <dt>Token expires</dt><dd>in 55 minutes</dd>
            </dl>
            <div className="m-scope">
              <div>
                <b>May</b>
                <span className="ok">Read invoices</span>
                <span className="ok">Read SAP vendors</span>
                <span className="ok">Draft payment proposal</span>
                <span className="hold">Execute payment, with approval</span>
              </div>
              <div>
                <b>May not</b>
                <span className="no">HR records</span>
                <span className="no">Payroll</span>
                <span className="no">Customer database</span>
                <span className="no">Send data outside the EU</span>
              </div>
            </div>
          </article>

          <div className="m-code">
            <div className="m-code-head">policies/finance.cedar</div>
            <pre>
              <span className="c">{"// InvoiceProcessor may read and propose, never pay alone"}</span>{"\n"}
              <span className="k">permit</span>{" ("}{"\n"}
              {"  principal == Agent::\"invoice-processor\","}{"\n"}
              {"  action in [Action::\"sap.read_invoice\","}{"\n"}
              {"             Action::\"sap.create_payment_proposal\"],"}{"\n"}
              {"  resource in Domain::\"finance\""}{"\n"}
              {");"}{"\n\n"}
              <span className="f">forbid</span>{" ("}{"\n"}
              {"  principal,"}{"\n"}
              {"  action == Action::\"sap.execute_payment\","}{"\n"}
              {"  resource"}{"\n"}
              {") "}<span className="k">unless</span>{" { context.approved_by in Role::\"finance-lead\" };"}{"\n\n"}
              <span className="f">forbid</span>{" ("}{"\n"}
              {"  principal,"}{"\n"}
              {"  action,"}{"\n"}
              {"  resource in Domain::\"payroll\""}{"\n"}
              {");"}
            </pre>
          </div>
        </div>
      </section>

      {/* ── EUROPE ── */}
      <section id="europe" className="wrap p-section rule-top">
        <div className="p-grid">
          <h2>Your auditor will ask who let the agent do that</h2>
          <div>
            <ul className="def-list">
              {COMPLIANCE.map((c) => (
                <li key={c.name}>
                  <strong>{c.name}</strong>
                  <span>{c.body}</span>
                </li>
              ))}
            </ul>
            <p className="small" style={{ marginTop: 16 }}>
              Mandate provides technical controls and evidence. It does not by itself make an organisation
              compliant.
            </p>
          </div>
        </div>
      </section>

      {/* ── OPEN CORE ── */}
      <section id="open" className="wrap p-section rule-top">
        <div className="p-grid" style={{ marginBottom: 40 }}>
          <h2>Open core</h2>
          <p className="h-section" style={{ fontSize: "clamp(26px, 3vw, 40px)", maxWidth: "22ch" }}>
            Read the code that guards your agents.
          </p>
        </div>
        <div className="m-editions">
          <article>
            <div className="m-ed-top"><strong>Mandate Gateway</strong><span>Apache 2.0</span></div>
            <p>The enforcement point. Open source, written in Rust, one binary, runs next to your agents.</p>
            <ul>
              <li>MCP proxy with per-agent identity</li>
              <li>Cedar policy evaluation</li>
              <li>Local audit log</li>
              <li>Docker or bare binary</li>
            </ul>
            <code className="m-cli">$ mandate run --policy ./policies</code>
          </article>
          <article className="dark">
            <div className="m-ed-top"><strong>Mandate Control</strong><span>Commercial</span></div>
            <p>For companies running agents across teams. Self-hosted or EU cloud.</p>
            <ul>
              <li>Agent inventory and owners</li>
              <li>Approval queue for held actions</li>
              <li>Signed, searchable audit trail</li>
              <li>Compliance evidence packs in EN, DE and RO</li>
              <li>SSO and role-based access</li>
            </ul>
          </article>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="access" className="wrap cta">
        <div className="cta-inner">
          <div>
            <p className="small" style={{ marginBottom: 12 }}>In development, looking for design partners</p>
            <h2 className="h-section">Running agents in production? Build Mandate with us.</h2>
          </div>
          <div className="hero-actions" style={{ marginTop: 0 }}>
            <Link className="btn" href="/contact">
              Become a design partner
              <span className="bar" aria-hidden />
            </Link>
            <Link className="btn btn-ghost" href="/work">All products</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
