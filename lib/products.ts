export type Status = "live" | "beta" | "in-development";

/**
 * Optional per-project SEO overrides. When present, the case-study page uses
 * these instead of the generic `${name} — Verumsell` / tagline defaults, so each
 * /work page can carry its own title, description, canonical URL and OG locale.
 */
export interface ProductSeo {
  title: string;
  description: string;
  canonical: string;
  /** e.g. "ro_RO" or "en_US". Defaults to en_US when omitted. */
  ogLocale?: string;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  category: "Health & Wellness" | "Education" | "Sales & Training" | "Occupational Health" | "AI Governance" | "Customer Acquisition";
  status: Status;
  year: string;
  url?: string;
  /** When true, cards link directly to `url` instead of an internal case page. */
  external?: boolean;
  /** Optional brand mark rendered as a watermark on feature cards. */
  logo?: string;
  subBrand?: "Buzomed";
  accent: string;
  accentInk: string;
  background: string;
  description: string;
  expertLayer: string;
  audience: string;
  highlights: string[];
  /** Optional per-project SEO overrides (title/description/canonical/OG locale). */
  seo?: ProductSeo;
}

export const PRODUCTS: Product[] = [
  {
    slug: "buzomed",
    name: "Buzomed",
    tagline: "Occupational medicine, modernised",
    category: "Occupational Health",
    status: "live",
    year: "2026",
    url: "https://www.buzomed.com",
    subBrand: "Buzomed",
    seo: {
      title: "Buzomed — software și platformă pentru medicina muncii | Verumsell",
      description:
        "Buzomed, platforma online pentru cabinete de medicina muncii: examinări, fișa de aptitudine conform HG 355/2007, scadențe și facturare. Dezvoltat de Verumsell.",
      canonical: "https://www.verumsell.com/work/buzomed",
      ogLocale: "ro_RO",
    },
    logo: "/brand/buzomed-mark.png",
    accent: "var(--buzomed)",
    accentInk: "#0A1F3A",
    background: "linear-gradient(135deg, #DCEAF5 0%, #B8D8DA 100%)",
    description:
      "A multi-tenant SaaS for occupational medicine practices, in daily use by Romanian cabinets. Companies, workplaces and employees; a guided examination flow that fills the official HG 355/2007 forms; signed fișe de aptitudine; recalls, vaccinations, medical events, compliance reports, contracts and invoicing — plus a portal where the client company's HR sees its own compliance. Built for the workflow Romanian medicina muncii actually runs on, with a clear path to DACH.",
    expertLayer:
      "Built around the real operational shape of an occupational medicine practice: companies as customers, employees as patients, workplaces carrying the risk profile, and the regulatory paperwork that has to come out the other end. Shaped with practising doctors — the periodic and pre-employment sheets were rebuilt field by field until a doctor signed them off. AES-256-GCM encrypted CNP, row-level security, optional two-factor sign-in and full audit logging — GDPR-grade from day one.",
    audience: "Occupational medicine practitioners and clinics in Romania, expanding to Germany and the wider DACH region.",
    highlights: [
      "Multi-tenant practice management with full data isolation (Supabase RLS)",
      "Guided examination flow that fills the official periodic and pre-employment (Dosar medical) sheets, with a pre-sign checklist",
      "Signed fișă de aptitudine on the official form, with employer requirements and a traceable correction of an already-signed fișă",
      "AES-256-GCM encrypted CNP with per-tenant salt — GDPR-grade from day one",
      "Excel/CSV employee import with AI column mapping, re-import diff, import history and undo",
      "Recalls and due dates: overdue and upcoming checks, bulk scheduling, e-mail notices to the client company",
      "Workplace risk profiles inherited by every employee assigned to the workplace; work sites kept separate from workplaces",
      "One-step transfer of an employee to another client company, with recalls recalculated and history left intact",
      "Compliance report with a 30/60/90-day forecast and an ITM inspection briefing; annual HG 355/2007 report with an AI-drafted narrative",
      "HR portal for client companies: compliance charts and signed fișe download, no clinical detail",
      "Iris, the in-app AI assistant that knows the platform and the regulations",
      "Contracts and invoices per company, including billing through medical networks (intermediaries)",
      "Global search (⌘K), duplicate merge, former-surname search and ANAF company autofill",
      "Role-based access, optional two-factor sign-in, full audit log, API keys and webhooks",
    ],
  },
  {
    slug: "ged",
    name: "GED",
    tagline: "Keep every obligation in the green.",
    category: "Occupational Health",
    status: "live",
    year: "2026",
    url: "https://getexpirationdate.com",
    logo: "/brand/ged-mark.svg",
    accent: "var(--ged-green)",
    accentInk: "#16211C",
    background: "linear-gradient(135deg, #ECEFE9 0%, #BFE0CB 100%)",
    description:
      "A safety & health compliance platform that watches every date a workplace can't afford to miss — training certificates, PPE service life, ISCIR and equipment inspections, fire and electrical checks, safety-data-sheet reviews, authorisations and permit renewals. A daily “Today” cockpit shows what is green, amber or red; reminders reach the responsible owner well before anything lapses; and when the inspector arrives, the whole record comes out as one inspection pack.",
    expertLayer:
      "Multi-tenant and compliance-by-design: EU-hosted, GDPR-minimal — dates and evidence, never sensitive detail. GED refuses health data outright: a medical document is recognised and deleted on upload. A built-in catalogue of Romanian and German obligations, each with its legal basis and cycle, sets up the register; escalating reminders reach the owner at 60, 30 and 7 days out. Every screen is fully in Romanian, German or English.",
    audience: "EHS and HR managers at small and mid-sized industrial companies in Romania and the DACH region.",
    highlights: [
      "“Today” cockpit — every obligation colour-coded by status, with a compliance trend and a “my obligations” view; works on a phone",
      "Escalating reminders at 60, 30 and 7 days, a Monday digest for each owner, and posts to Microsoft Teams or Slack",
      "Scan a certificate with a phone — AI reads the new date, you confirm it",
      "Inspection pack — readiness check and one ZIP with the register, audit PDF and every certificate behind it",
      "QR inspection tags — stick one on a machine and anyone can scan its current status",
      "Calendar view and a personal feed for Outlook, Google Calendar and iPhone",
      "Spreadsheet import, bulk renew and reassign, recurring obligations and multi-site registers",
      "Free safety-obligations check — answer a few questions, see which obligations apply, in RO, DE and EN",
      "Team roles (admin / manager / viewer), Sign in with Microsoft, full audit trail and built-in GDPR export and erasure",
    ],
  },
  {
    slug: "wls",
    name: "WLS",
    tagline: "Rethinking the rules that govern us",
    category: "AI Governance",
    status: "live",
    year: "2026",
    url: "https://worldlegalservice.com",
    external: true,
    logo: "/brand/wls-mark.png",
    accent: "var(--wls-gold)",
    accentInk: "#1C1710",
    background: "linear-gradient(135deg, #FAF8F1 0%, #EDE5CE 100%)",
    description:
      "World Legal Services — an independent publication on AI governance. Analysis of the EU AI Act, machine ethics, and the frameworks emerging to govern intelligent systems, published in English, Romanian, and German.",
    expertLayer:
      "Written from working knowledge of EU regulatory practice and hands-on AI system development — policy analysis grounded in how these systems are actually built, deployed, and governed.",
    audience: "Policymakers, compliance professionals, and anyone tracking how AI regulation takes shape in Europe.",
    highlights: [
      "Trilingual publication: English, Romanian, German",
      "Five content pillars covering AI governance end to end",
      "EU AI Act analysis and institutional mapping",
      "Briefings format for fast-moving regulatory developments",
    ],
  },
  {
    slug: "statura-labs-dynamics",
    name: "Statura Labs Dynamics",
    tagline: "Occupational safety and environmental protection — one platform for DACH",
    category: "Occupational Health",
    status: "live",
    year: "2026",
    url: "https://staturalabs.com",
    logo: "/brand/statura_logo_on_light.png",
    accent: "var(--sld-steel)",
    accentInk: "var(--sld-slate)",
    background: "linear-gradient(135deg, #E4E8EA 0%, #C3CBCF 100%)",
    description:
      "An integrated occupational safety, health and environmental-protection platform for Austria, Germany and Switzerland. Risk assessment (the Austrian Evaluierung), hazardous substances, instructions, inspections, incidents, measures, a legal register and environmental management live in one system — and the legally required documents, from the SGD to Betriebsanweisungen and the waste-management concept, come straight out of the data. Companies switch on the modules they need, from a first workstation to a complete management system.",
    expertLayer:
      "Built so that law, terminology and documents follow the country a site is actually in: Austrian ASchG and AUVA logic, German ArbSchG, GefStoffV and DGUV, with Switzerland in preparation. Every assessment, measure and record is versioned and traceable to its legal basis, and corrective measures are closed only when a re-assessment proves they worked. Ergonomic posture is scored region by region against a documented ISO 11228 / EN 1005 methodology — no camera, no video. The assessment chain is person-free; the personal data the law does require (instruction proof, incident records) sits in a separate compartment, with health data encrypted and every read audited.",
    audience: "Safety officers (SFK, Sifa), environmental managers and leadership at industrial and commercial companies in the DACH region — Austria first, Germany alongside, Switzerland in preparation. In active development with pilot partners.",
    highlights: [
      "Risk assessment / Evaluierung across every hazard category, with ISO 11228 / EN 1005 ergonomic scoring and effectiveness checks",
      "Hazardous substances: register, SDS import with AI extraction and consistency checks, exposure limits, storage checks and Betriebsanweisungen",
      "Instructions (Unterweisungen): derived obligations, training sessions, proof and deadline tracking",
      "Inspections & audits with templates, where every finding becomes a measure",
      "Incidents: accidents and near-misses, investigation, statutory notifications and the first-aid book",
      "Environment: environmental aspects, quantities and waste, and the waste-management concept under the AWG",
      "Central measures register, legal register per site, cockpit, calendar and KPIs that never rank an individual",
      "Generated documents — SGD, Betriebsanweisungen, AWK — archived tamper-evident",
      "Safety notices that staff confirm they have read, and an employee self-service view",
      "Per-company modules and roles, two-factor sign-in, row-level security, append-only audit log — GDPR by design",
      "German-language interface with an in-app handbook (Hilfe)",
    ],
  },
  {
    slug: "studiu-bac",
    name: "Studiu BAC",
    tagline: "Bacalaureat preparation",
    category: "Education",
    status: "in-development",
    year: "2026",
    accent: "var(--studiu-blue)",
    accentInk: "#0A1F2E",
    background: "linear-gradient(135deg, #D6E3EE 0%, #A8C5D9 100%)",
    description:
      "The same study-companion engine, scaled to the Bacalaureat. Multi-subject curriculum, two-gate progression, exam-day countdown. In active development.",
    expertLayer: "Coming soon.",
    audience: "Romanian high-school students preparing for the Bacalaureat.",
    highlights: [
      "Romanian, Mathematics, and chosen specialty subject",
      "Earned-progress system with proof gating",
      "Mock-exam mode with timed conditions",
      "Targeted release: spring 2027",
    ],
  },
  {
    slug: "sales-trainer",
    name: "Sales Trainer",
    tagline: "Practice, not theory",
    category: "Sales & Training",
    status: "in-development",
    year: "2027",
    accent: "var(--salestraining)",
    accentInk: "#0F1F1A",
    background: "linear-gradient(135deg, #D6E0DA 0%, #A8B8B0 100%)",
    description:
      "AI-powered sales role-play. Stand in front of a difficult prospect and rehearse — with feedback grounded in 20 years of sales-training methodology, not LinkedIn quotes.",
    expertLayer: "Coming soon.",
    audience: "Sales professionals, founders, and anyone who has to close.",
    highlights: [
      "Realistic prospect role-play with adaptive personas",
      "Feedback grounded in proven methodology",
      "Scenario library: cold outreach, objection handling, negotiation, closing",
      "B2B tier for sales teams",
    ],
  },
  {
    slug: "vivo",
    name: "Vivo",
    tagline: "AI-guided homeopathic consultation",
    category: "Health & Wellness",
    status: "live",
    year: "2026",
    url: "https://vivo.verumsell.com",
    accent: "var(--vivo)",
    accentInk: "#1F3A1A",
    background: "linear-gradient(135deg, #E8EDD9 0%, #DDD3B8 100%)",
    description:
      "A 35-question constitutional intake interview that produces a personalised remedy protocol grounded in vetted materia medica. Not a chatbot — a structured clinical workflow with the rigour homeopathy actually demands.",
    expertLayer:
      "Built on a curated knowledge base of approved materia medica sources. The AI never invents — it works strictly within sources that have been vetted at the database level.",
    audience: "Practitioners, students of homeopathy, and individuals seeking a thoughtful first-line consultation.",
    highlights: [
      "35-question constitutional intake mapped to classical homeopathic frameworks",
      "Personalised remedy + potency + dosing protocol with full rationale",
      "Source-bounded AI: no fabrication outside vetted materia medica",
      "Lifestyle considerations and clinical cautions included",
    ],
  },
  {
    slug: "custos",
    name: "Custos",
    tagline: "Runtime control for AI agents",
    category: "AI Governance",
    status: "in-development",
    year: "2026",
    logo: "/brand/custos-mark.svg",
    accent: "var(--custos-rust)",
    accentInk: "#16181D",
    background: "linear-gradient(135deg, #F4F1EA 0%, #E6D3C4 100%)",
    description:
      "Custos sits between a company's AI agents and the tools they use. Every call is identified, checked against policy, recorded in a tamper-evident log, and then allowed, blocked or held for a human — before it happens, not after.",
    expertLayer:
      "Built as infrastructure, not a chatbot: a single Rust gateway that runs inside the customer's network, default-deny Cedar policies, hash-chained audit records with keyed hashing of arguments for GDPR, and fail-closed behaviour on every error path. The gateway is open source; Custos Control adds agent management, human approvals and evidence exports for the EU AI Act, NIS2 and GDPR.",
    audience:
      "European companies running AI agents in production — security, IT and compliance teams in the DACH region and Romania.",
    highlights: [
      "Own identity and short-lived token for every agent, with a named owner",
      "Default-deny policies in Cedar, versioned and checked before they go live",
      "Detects IBANs, card numbers, CNP, Steuer-ID, secrets and bulk exports in each call",
      "Risky actions wait for a named person to approve them",
      "Hash-chained audit log that proves it was not edited",
      "Self-hosted in the customer's network; open-source gateway, Apache 2.0",
    ],
  },
  {
    // Has its own page (app/work/verumcrew). Verumcrew's public texts say what a client gains and
    // never how it works: no feature lists, screenshots, steps or prices.
    slug: "verumcrew",
    name: "Verumcrew",
    tagline: "An AI sales team that finds new B2B clients while you do your best work",
    category: "Customer Acquisition",
    status: "live",
    year: "2026",
    url: "https://verumcrew.com",
    logo: "/brand/verumcrew-mark.svg",
    accent: "var(--verumcrew)",
    accentInk: "#46494C",
    background: "linear-gradient(135deg, #EDEDEE 0%, #E1EFF3 100%)",
    description:
      "Verumcrew is an AI sales team for studios, freelancers and small companies that sell to other businesses. It keeps customer acquisition going in the background, so the customer base grows while the owner does the work.",
    expertLayer: "Set up by hand for each business, openly AI, and built in Europe with its rules on contact and data in mind.",
    audience: "Studios, freelancers, consultants, agencies and small companies that sell to other businesses.",
    highlights: [
      "Looking for clients every week, also in the busy ones",
      "Nothing is said in your name until you agree",
      "Openly AI, with a real person behind it",
    ],
  },
];

export const CATEGORIES = [
  "Occupational Health",
  "AI Governance",
  "Customer Acquisition",
  "Education",
  "Health & Wellness",
  "Sales & Training",
] as const;

export function bySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function byCategory(cat: string): Product[] {
  return PRODUCTS.filter((p) => p.category === cat);
}

export function bySubBrand(brand: "Buzomed"): Product[] {
  return PRODUCTS.filter((p) => p.subBrand === brand);
}
