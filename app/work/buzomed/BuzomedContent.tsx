"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

// ─── Translations ────────────────────────────────────────────────────────────

const T = {
  ro: {
    backLink: "← Toate proiectele",
    category: "Medicină Muncii",
    partOf: "↳ Parte din Verumsell",
    tagline: "Medicina muncii, modernizată.",

    s01_eyebrow: "01 / Prezentare generală",
    s01_body1:
      "Buzomed este o platformă SaaS multi-tenant pentru cabinetele de medicina muncii din România. Gestionează tot ce ține de activitatea cabinetului — de la primul contract cu o firmă până la fișa de aptitudine semnată care ajunge înapoi la angajator — și tot ce se întâmplă între ele: angajați, locuri de muncă, examinări programate și finalizate, evidența vaccinărilor, facturare și rapoarte de reglementare.",
    s01_body2:
      "Platforma este construită în jurul unității reale de lucru din medicina muncii: o firmă trimite angajații la controale periodice, medicul îi examinează, iar un document cu valoare legală certifică dacă fiecare angajat este apt pentru rolul său. Buzomed automatizează acest ciclu de la cap la coadă — indiferent de câte cabinete folosesc platforma, cu izolare completă între chiriași și protecție a datelor la nivel GDPR.",

    s02_eyebrow: "02 / Stratul de expertiză",
    s02_heading: "Ce stă în spatele platformei",
    s02_body1:
      "Construită de cineva care a petrecut ani întregi în securitate și sănătate în muncă — nu de cineva care a citit legislația pe fugă. Modelul de date reflectă cum funcționează medicina muncii în realitate: firmele sunt clienți, angajații sunt pacienți, locurile de muncă poartă profilul de risc care determină tipul și frecvența examinărilor, iar fișa de aptitudine este documentul legal spre care converge întregul flux de lucru.",
    s02_body2:
      "CNP-ul (codul numeric personal) este stocat criptat AES-256-GCM cu un salt per chiriaș — nu apare niciodată în text clar, nici măcar în backup-uri. Politicile de securitate la nivel de rând (Row-Level Security) aplică izolarea chiriașilor direct la nivelul bazei de date, astfel încât nicio eroare la nivel de aplicație nu poate expune datele unui cabinet altora. Fiecare citire și scriere sensibilă este înregistrată într-un jurnal de audit imutabil.",

    s03_eyebrow: "03 / Flux de lucru principal",
    s03_heading: "Programare → Examinare → Semnare → Arhivare",
    s03_body1:
      "Fluxul de examinare este inima Buzomed. Pagina de examinare ghidează medicul pas cu pas — context, anamneză, examen clinic pe aparate și sisteme, investigații (tensiune, acuitate vizuală, audiometrie, spirometrie) și verdict: apt, apt condiționat, inapt temporar sau inapt, cu restricții și intervalul de rechemare. Un panou de context arată permanent profilul de risc al locului de muncă și istoricul angajatului.",
    s03_body2:
      "Datele completate o singură dată ajung direct pe formularele oficiale: fișa de examen medical periodic și, la angajare, Dosarul medical. Medicul vede exact ce se tipărește, iar o listă de verificare înainte de semnare arată ce mai lipsește. Fișa de aptitudine se generează pe formularul oficial HG 355/2007, cu cerințele angajatorului adăugate automat la condiții.",
    s03_body3:
      "Fișele semnate sunt arhivate în istoricul angajatului, cu codul profesional și metoda de semnare a medicului. Când datele se schimbă după semnare, o fișă deja semnată poate fi corectată sau retrasă printr-o acțiune dedicată, cu motiv și urmă completă în jurnalul de audit — fără să fie nevoie de o examinare nouă.",

    s04_eyebrow: "04 / Firme și angajați",
    s04_heading: "Structura reală a cabinetului",
    s04_body1:
      "Firmele sunt unitatea de facturare. Fiecare firmă poate avea mai multe locuri de muncă, iar fiecare loc de muncă poartă un profil de risc (factori fizici, chimici, biologici, ergonomici, psihosociali) cu sugestii automate pe baza codului CAEN. Angajații sunt atribuiți locurilor de muncă — iar această atribuire, cu data de început și motivul, determină tipul de examinare și programarea.",
    s04_body2:
      "Importul Excel/CSV acceptă exportul HR pe care firma îl are deja: antetul poate fi oriunde în primele rânduri, se citesc toate foile, iar coloanele sunt mapate automat cu AI (și pot fi corectate manual). La reimport, o comparație arată angajații noi, cei lipsă și cei mutați; fiecare import are istoric și poate fi anulat. Firmele noi se completează automat din ANAF după CUI.",
    s04_body3:
      "Un angajat poate fi transferat la altă firmă-client într-un singur pas: istoricul medical rămâne neatins, controalele deschise se recalculează după noul post, iar examenul la angajare se programează automat. Duplicatele se combină fără pierderi, numele de familie anterior rămâne căutabil, iar căutarea globală (Ctrl K) găsește orice angajat, firmă sau fișă. CNP-ul este afișat doar la cerere.",

    s05_eyebrow: "05 / Rechemări și programări",
    s05_heading: "Nimic nu trece neobservat",
    s05_body1:
      "Fiecare examinare finalizată creează automat o rechemare pentru următoarea, pe baza intervalului recomandat. Coada de rechemări afișează examinările expirate și cele viitoare, cu filtre după firmă, loc de muncă, departament, tip de examinare și orizont de timp (expirate / această săptămână / această lună / următoarele 90 de zile).",
    s05_body2:
      "Programarea în masă din coada de rechemări permite medicului să selecteze un grup de angajați și să programeze toate examinările lor viitoare într-un singur wizard — alegând data, ora, locația și medicul o singură dată pentru toată selecția. Dashboard-ul afișează rechemările expirate ca primul element de acțiune la autentificare.",

    s06_eyebrow: "06 / Vaccinări și evenimente medicale",
    s06_heading: "Dosarul complet de sănătate ocupațională",
    s06_body1:
      "Evidența vaccinărilor este ținută per angajat, cu numele vaccinului, data administrării, numărul de lot, calea de administrare (IM, SC, oral, intranazal) și medicul care a administrat. Istoricul complet al vaccinărilor este disponibil în profilul angajatului și în arhiva documentelor sale.",
    s06_body2:
      "Accidentele de muncă, episoadele de îmbolnăvire bruscă și evenimentele de prim ajutor sunt înregistrate ca evenimente medicale cu urmărirea evoluției (recuperat, spitalizat, tratament în curs). Acestea alimentează raportarea de reglementare pe care cabinetele de medicina muncii din România sunt obligate să o producă.",

    s07_eyebrow: "07 / Rapoarte",
    s07_heading: "Datele care contează pentru cabinet",
    s07_body1:
      "Rapoartele acoperă activitatea cabinetului, scadențele, expunerile la noxe, vaccinările, încărcarea fiecărui medic și un snapshot pentru inspecție — cu grafice și export CSV. Raportul de conformitate per firmă arată rata actuală, o prognoză la 30/60/90 de zile și un briefing pentru un control ITM, exportabil în PDF.",
    s07_body2:
      "Raportul anual către angajator, cerut de HG 355/2007, se generează din datele firmei, cu o narativă redactată de AI pe care medicul o verifică și o ajustează — în loc de ore de redactare manuală.",

    s08_eyebrow: "08 / Contracte și facturare",
    s08_heading: "Latura de business a cabinetului",
    s08_body1:
      "Fiecare firmă client poate avea unul sau mai multe contracte (ciornă → activ → expirat / reziliat), cu date de început și sfârșit, valoare și note. Contractele sunt ancora relației de facturare.",
    s08_body2:
      "Facturile sunt gestionate per firmă — poziții, totaluri, scadență și status (ciornă / emisă / plătită / restantă), cu numerotare automată. Pentru firmele care vin printr-o rețea medicală (MedLife, Regina Maria etc.), cabinetul facturează intermediarul, în timp ce fișa și raportul rămân pe numele firmei reale.",

    s09_eyebrow: "09 / Securitate și multi-tenant",
    s09_heading: "Conformitate GDPR de la zero",
    s09_body1:
      "Fiecare înregistrare din baza de date poartă un tenantId. Politicile de securitate la nivel de rând din Supabase aplică izolarea la nivelul PostgreSQL — chiar dacă codul aplicației ar avea un bug, un chiriaș nu poate citi datele altui chiriaș. Aceasta nu este middleware opțional; este modelul de securitate.",
    s09_body2:
      "CNP-ul este stocat criptat AES-256-GCM cu un salt unic derivat per chiriaș. Decriptarea are loc doar la acțiunea explicită a utilizatorului, printr-o componentă dedicată de dezvăluire. Hash-ul CNP-ului este stocat separat pentru verificări de duplicare, fără a fi necesară decriptarea în masă.",
    s09_body3:
      "Toate acțiunile sensibile sunt scrise într-un jurnal de audit imutabil. Controlul accesului pe roluri (administrator cabinet, medic, asistent, HR firmă) decide ce vede și ce face fiecare; autentificarea în doi pași cu aplicație de autentificare e disponibilă pentru toate rolurile. Integrările se fac prin chei API și webhook-uri.",

    s10_eyebrow: "10 / Acces și abonament",
    s10_heading: "Acces pe bază de invitație",
    s10_body1:
      "Buzomed este disponibil pe bază de invitație. Cabinetele interesate solicită acces, iar contul este configurat de echipa Verumsell după o scurtă discuție — nu există înregistrare self-serve și nici perioadă de probă automată.",
    s10_body2:
      "Abonamentul este lunar, calculat în funcție de numărul de angajați gestionați în platformă. Nu există plată cu cardul în aplicație — facturarea se face manual de către Verumsell, pe baza unui contract.",
    s10_body3:
      "Prospecții pot încerca un demo public, cu date fictive, pe baza unui link primit de la noi, iar cabinetele noi pornesc cu tenanți demo pentru instruire — fără a atinge datele de producție. Sistemul aplică limitele abonamentului cu un mesaj clar, nu cu o eroare tăcută.",

    s11_eyebrow: "11 / Portal HR și asistentul Iris",
    s11_heading: "Pentru firmă și pentru cabinet",
    s11_body1: "Firmele-client au propriul portal HR: la autentificare văd grafice cu starea de conformitate a angajaților și pot descărca fișele de aptitudine semnate — fără acces la detalii medicale. Firma nu mai sună la cabinet ca să afle cine e scadent.",
    s11_body2: "În aplicație, Iris — asistentul AI al platformei — răspunde la întrebări despre Buzomed și medicina muncii în limbajul utilizatorului: unde se află o funcție, ce buton trebuie apăsat, cum se corectează o fișă semnată. E construită pentru medici și asistente care nu vor să citească un manual.",

    featureLabel: "Rezumat funcționalități",
    features: [
      { label: "Flux examinări", value: "Pas cu pas → fișă semnată pe formular oficial" },
      { label: "Formulare oficiale", value: "Examen periodic, Dosar medical, fișă HG 355/2007" },
      { label: "Corectare fișă semnată", value: "Cu motiv și urmă de audit" },
      { label: "Criptare CNP", value: "AES-256-GCM, salt per tenant" },
      { label: "Izolare tenant", value: "Supabase RLS la nivelul bazei de date" },
      { label: "Import în masă", value: "Excel/CSV, mapare AI, diff, istoric și anulare" },
      { label: "Transfer angajat", value: "La altă firmă, într-un singur pas" },
      { label: "Motor rechemări", value: "Scadențe automate, programare în masă" },
      { label: "Profiluri risc", value: "Moștenite de angajații locului de muncă" },
      { label: "Evidență vaccinări", value: "Istoric complet per angajat" },
      { label: "Evenimente medicale", value: "Accidente, îmbolnăviri, prim ajutor" },
      { label: "Rapoarte", value: "Activitate, scadențe, noxe, inspecție" },
      { label: "Conformitate", value: "Prognoză 30/60/90 zile, briefing ITM" },
      { label: "Raport anual", value: "HG 355/2007, narativă AI" },
      { label: "Portal HR", value: "Grafice conformitate + fișe semnate" },
      { label: "Asistent AI", value: "Iris, în aplicație" },
      { label: "Facturare", value: "Per firmă și prin intermediari" },
      { label: "Securitate", value: "Roluri, 2FA, jurnal audit" },
      { label: "Integrări", value: "Chei API și webhook-uri" },
      { label: "Acces", value: "La cerere, pe bază de invitație" },
    ],

    ctaEyebrow: "Începe",
    ctaHeading: "Solicită acces.",
    ctaSubheading: "Solicită o demonstrație.",
    ctaButton: "Deschide Buzomed →",
    ctaContact: "Solicită acces →",
    ctaBack: "← Toate proiectele",
  },

  en: {
    backLink: "← All work",
    category: "Occupational Health",
    partOf: "↳ Part of Verumsell",
    tagline: "Occupational medicine, modernised.",

    s01_eyebrow: "01 / Overview",
    s01_body1:
      "Buzomed is a multi-tenant SaaS platform for occupational medicine cabinets in Romania. It handles everything from the first company contract to the signed fișă de aptitudine that goes back to the employer — and all the operational work in between: employees, workplaces, scheduled and completed examinations, vaccination records, invoicing, and regulatory reports.",
    s01_body2:
      "The platform is built around the real unit of work in medicina muncii: a company sends employees for periodic check-ups, a practitioner examines them, and a legally compliant document certifies whether each employee is fit for their role. Buzomed automates that cycle end-to-end — across as many cabinets as use the platform, with full tenant isolation and GDPR-grade data handling.",

    s02_eyebrow: "02 / The expert layer",
    s02_heading: "What's behind the platform",
    s02_body1:
      "Built by someone who spent years inside health and safety — not by someone who looked up the legislation. The data model reflects how medicina muncii actually works: companies are customers, employees are patients, workplaces carry the risk profile that determines examination type and frequency, and the fișă de aptitudine is the legal output the whole workflow converges on.",
    s02_body2:
      "CNP (the Romanian personal identification number) is stored AES-256-GCM encrypted with a per-tenant salt — it never sits in plain text, not even in backups. Row-level security enforces tenant boundaries at the database layer, so no application-side mistake can leak one cabinet's data to another. Every sensitive read and write lands in an immutable audit log.",

    s03_eyebrow: "03 / Core workflow",
    s03_heading: "Schedule → Examine → Sign → Archive",
    s03_body1:
      "The examination workflow is the heart of Buzomed. The examination page guides the practitioner step by step — context, history, the clinical exam by organ system, measurements (blood pressure, vision, audiometry, spirometry) and the verdict: apt, apt condiționat, inapt temporar or inapt, with restrictions and the recall interval. A context panel keeps the workplace risk profile and the employee's history in view throughout.",
    s03_body2:
      "What is entered once lands directly on the official forms: the periodic examination sheet and, for pre-employment exams, the Dosar medical. The practitioner sees exactly what will print, and a pre-sign checklist shows what is still missing. The fișă de aptitudine is generated on the official HG 355/2007 form, with the employer's requirements added to its conditions automatically.",
    s03_body3:
      "Signed fișe are archived to the employee's history, with the practitioner's professional code and signing method. When data changes after signing, an already-signed fișă can be corrected or withdrawn through a dedicated action, with a reason and a full audit trail — no new examination needed.",

    s04_eyebrow: "04 / Companies & employees",
    s04_heading: "The actual structure of the practice",
    s04_body1:
      "Companies are the billing unit. Each company can have multiple workplaces, each workplace carries a risk profile (physical, chemical, biological, ergonomic, psychosocial hazards) with auto-suggestions based on CAEN activity code. Employees are assigned to workplaces — and that assignment, with its start date and reason, is what drives examination type and scheduling.",
    s04_body2:
      "Excel/CSV import takes the HR export a company already has: the header can sit anywhere in the first rows, every sheet is read, and columns are mapped automatically with AI (and can be corrected by hand). On re-import, a diff shows who is new, who is missing and who moved; every import has a history and can be undone. New companies are filled in from ANAF by their CUI.",
    s04_body3:
      "An employee can be transferred to another client company in one step: the medical history stays untouched, open recalls are recalculated for the new job, and the pre-employment exam is scheduled automatically. Duplicates merge without loss, a former surname stays searchable, and global search (Ctrl K) finds any employee, company or fișă. CNP is revealed only on demand.",

    s05_eyebrow: "05 / Recalls & scheduling",
    s05_heading: "Nothing falls through the cracks",
    s05_body1:
      "Every completed examination automatically creates a recall for the next one, based on the recommended interval. The recall queue surfaces overdue and upcoming examinations filtered by company, workplace, department, examination type, and time horizon (overdue / this week / this month / next 90 days).",
    s05_body2:
      "Bulk scheduling from the recall queue lets the practitioner select a group of employees and schedule all their next examinations in one wizard — choosing date, time, location, and practitioner once and applying it across the selection. The dashboard surfaces overdue recalls as the first action item practitioners see on login.",

    s06_eyebrow: "06 / Vaccinations & medical events",
    s06_heading: "The full occupational health record",
    s06_body1:
      "Vaccination records are tracked per employee with vaccine name, administration date, lot number, administration route (IM, SC, oral, intranasal), and administering practitioner. The full vaccination history is available on the employee profile and in their document archive.",
    s06_body2:
      "Workplace accidents, sudden illness episodes, and first-aid events are recorded as medical events with outcome tracking (recovered, hospitalized, ongoing treatment). These feed the regulatory reporting that Romanian occupational medicine practices are required to produce.",

    s07_eyebrow: "07 / Reports",
    s07_heading: "The numbers that matter to the practice",
    s07_body1:
      "Reports cover practice activity, due dates, hazard exposures, vaccinations, each practitioner's workload and an inspection snapshot — with charts and CSV export. The per-company compliance report shows the current rate, a 30/60/90-day forecast and a briefing for a labour-inspectorate (ITM) visit, exportable as PDF.",
    s07_body2:
      "The annual report to the employer required by HG 355/2007 is generated from the company's data, with an AI-drafted narrative the practitioner reviews and adjusts — instead of hours of writing by hand.",

    s08_eyebrow: "08 / Contracts & invoicing",
    s08_heading: "The business side of the cabinet",
    s08_body1:
      "Each client company can have one or more contracts (draft → active → expired / terminated), with start and end dates, value, and notes. Contracts are the anchor for the billing relationship.",
    s08_body2:
      "Invoices are managed per company — line items, totals, due date and status (draft / issued / paid / overdue), auto-numbered. For companies that come through a medical network (MedLife, Regina Maria and others), the practice invoices the intermediary, while the fișă and the annual report stay in the name of the real employer.",

    s09_eyebrow: "09 / Security & multi-tenancy",
    s09_heading: "GDPR-grade from the ground up",
    s09_body1:
      "Every row in the database carries a tenantId. Supabase row-level security policies enforce isolation at the PostgreSQL layer — even if application code had a bug, one tenant cannot read another's data. This is not optional middleware; it is the security model.",
    s09_body2:
      "CNP is stored AES-256-GCM encrypted with a unique salt derived per tenant. Decryption only happens on explicit user action in a dedicated reveal component. The hash of the CNP is stored separately for deduplication checks without ever needing to decrypt in bulk.",
    s09_body3:
      "All sensitive actions are written to an immutable audit log. Role-based access (practice admin, practitioner, assistant, company HR) decides what each user sees and does; two-factor sign-in with an authenticator app is available for every role. Integrations run through API keys and webhooks.",

    s10_eyebrow: "10 / Access & subscription",
    s10_heading: "Invite-only access",
    s10_body1:
      "Buzomed is invite-only. Interested practices request access, and the account is set up by the Verumsell team after a short conversation — there is no self-serve signup and no automatic free trial.",
    s10_body2:
      "Billing is a monthly subscription based on the number of employees managed in the platform. There is no in-app card payment — invoicing is handled manually by Verumsell against a contract.",
    s10_body3:
      "Prospects can try a public demo with fictional data via a link we send them, and new practices start with demo tenants for training — without touching production data. The system enforces the subscription caps with a clear prompt rather than failing silently.",

    s11_eyebrow: "11 / HR portal & the Iris assistant",
    s11_heading: "For the company and for the practice",
    s11_body1: "Client companies get their own HR portal: on login they see charts of their employees' compliance status and can download signed fișe de aptitudine — with no access to clinical detail. The company no longer has to phone the practice to find out who is due.",
    s11_body2: "Inside the app, Iris — the platform's AI assistant — answers questions about Buzomed and occupational medicine in the user's own terms: where a feature lives, which button to press, how to correct a signed fișă. It is built for doctors and nurses who would rather not read a manual.",

    featureLabel: "Feature summary",
    features: [
      { label: "Examination workflow", value: "Step by step → signed fișă on the official form" },
      { label: "Official forms", value: "Periodic sheet, Dosar medical, HG 355/2007 fișă" },
      { label: "Signed-fișă correction", value: "With reason and audit trail" },
      { label: "CNP encryption", value: "AES-256-GCM, per-tenant salt" },
      { label: "Tenant isolation", value: "Supabase RLS at database layer" },
      { label: "Bulk import", value: "Excel/CSV, AI mapping, diff, history and undo" },
      { label: "Employee transfer", value: "To another company, in one step" },
      { label: "Recall engine", value: "Automatic due dates, bulk scheduling" },
      { label: "Risk profiles", value: "Inherited by the workplace's employees" },
      { label: "Vaccination records", value: "Full history per employee" },
      { label: "Medical events", value: "Accidents, illness, first aid" },
      { label: "Reports", value: "Activity, due dates, hazards, inspection" },
      { label: "Compliance", value: "30/60/90-day forecast, ITM briefing" },
      { label: "Annual report", value: "HG 355/2007, AI narrative" },
      { label: "HR portal", value: "Compliance charts + signed fișe" },
      { label: "AI assistant", value: "Iris, inside the app" },
      { label: "Invoicing", value: "Per company and via intermediaries" },
      { label: "Security", value: "Roles, 2FA, audit log" },
      { label: "Integrations", value: "API keys and webhooks" },
      { label: "Access", value: "On request, invite-only" },
    ],

    ctaEyebrow: "Get started",
    ctaHeading: "Request access.",
    ctaSubheading: "Book a demo.",
    ctaButton: "Open Buzomed →",
    ctaContact: "Request access →",
    ctaBack: "← All work",
  },
} as const;

type Lang = keyof typeof T;

export default function BuzomedContent() {
  const [lang, setLang] = useState<Lang>("ro");

  useEffect(() => {
    const saved = localStorage.getItem("buzomed-lang") as Lang | null;
    if (saved === "en" || saved === "ro") setLang(saved);
  }, []);

  // Keep the document language in sync with the visible content. The server
  // renders <html lang="ro"> for this route (see middleware.ts + app/layout.tsx);
  // this mirrors the active toggle on the client when the visitor switches.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const switchLang = (l: Lang) => {
    setLang(l);
    localStorage.setItem("buzomed-lang", l);
  };

  const t = T[lang];

  const btnBase: React.CSSProperties = {
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    padding: "6px 12px",
    border: "1px solid #0A1F3A",
    cursor: "pointer",
    background: "transparent",
    color: "#0A1F3A",
    opacity: 0.6,
    transition: "opacity 0.2s, background 0.2s",
  };
  const btnActive: React.CSSProperties = {
    ...btnBase,
    background: "#0A1F3A",
    color: "#DCEAF5",
    opacity: 1,
  };

  // Contextual intro sentence with an in-content link to the product site.
  const intro =
    lang === "ro" ? (
      <>
        Buzomed este un{" "}
        <a
          href="https://www.buzomed.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "inherit", textDecoration: "underline" }}
        >
          software de medicina muncii
        </a>{" "}
        pentru cabinetele din România: de la programarea examinărilor până la fișa de aptitudine semnată și arhivată.
      </>
    ) : (
      <>
        Buzomed is{" "}
        <a
          href="https://www.buzomed.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "inherit", textDecoration: "underline" }}
        >
          occupational medicine software
        </a>{" "}
        for clinics in Romania: from scheduling examinations to the signed, archived fișă de aptitudine.
      </>
    );

  return (
    <div lang={lang}>
      {/* ── HERO ── */}
      <section
        style={{
          background: "linear-gradient(135deg, #DCEAF5 0%, #B8D8DA 100%)",
          color: "#0A1F3A",
          padding: "160px 32px 100px",
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div style={{ maxWidth: 1440, margin: "0 auto", width: "100%" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 48,
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <Link
              href="/work"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                opacity: 0.7,
                color: "#0A1F3A",
              }}
            >
              {t.backLink}
            </Link>

            <div style={{ display: "flex", gap: 0 }}>
              <button
                onClick={() => switchLang("ro")}
                style={lang === "ro" ? btnActive : btnBase}
                aria-pressed={lang === "ro"}
              >
                RO
              </button>
              <button
                onClick={() => switchLang("en")}
                style={{ ...(lang === "en" ? btnActive : btnBase), borderLeft: "none" }}
                aria-pressed={lang === "en"}
              >
                EN
              </button>
            </div>
          </div>

          <div style={{ display: "flex", gap: 16, marginBottom: 32, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.7 }}>
              {t.category}
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", padding: "6px 10px", border: "1px solid #0A1F3A", opacity: 0.8 }}>
              ● Live
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.7 }}>
              {t.partOf}
            </span>
          </div>

          <h1 className="display" style={{ fontSize: "clamp(48px, 11vw, 200px)", fontWeight: 400, lineHeight: 0.9, marginBottom: 32, color: "#0A1F3A" }}>
            Buzomed
          </h1>
          <p className="display" style={{ fontSize: "clamp(20px, 3vw, 40px)", fontWeight: 300, fontStyle: "italic", maxWidth: 900, opacity: 0.85, lineHeight: 1.2, color: "#0A1F3A" }}>
            {t.tagline}
          </p>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section style={{ padding: "100px 32px", maxWidth: 1440, margin: "0 auto" }}>
        <div className="grid-detail">
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>{t.s01_eyebrow}</div>
          </div>
          <div style={{ fontSize: "clamp(18px, 2vw, 22px)", lineHeight: 1.55, color: "var(--ink-soft)" }}>
            <p style={{ marginBottom: 24 }}>{intro}</p>
            {t.s01_body1}<br /><br />{t.s01_body2}
          </div>
        </div>
      </section>

      {/* ── EXPERT LAYER ── */}
      <section style={{ padding: "100px 32px", maxWidth: 1440, margin: "0 auto", borderTop: "1px solid var(--line-soft)" }}>
        <div className="grid-detail">
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>{t.s02_eyebrow}</div>
            <h3 className="display" style={{ fontSize: "clamp(24px, 3vw, 40px)", lineHeight: 1.05 }}>{t.s02_heading}</h3>
          </div>
          <div style={{ fontSize: 19, lineHeight: 1.65, color: "var(--ink-soft)" }}>
            {t.s02_body1}<br /><br />{t.s02_body2}
          </div>
        </div>
      </section>

      {/* ── CORE WORKFLOW ── */}
      <section style={{ padding: "100px 32px", maxWidth: 1440, margin: "0 auto", borderTop: "1px solid var(--line-soft)" }}>
        <div className="grid-detail">
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>{t.s03_eyebrow}</div>
            <h3 className="display" style={{ fontSize: "clamp(24px, 3vw, 40px)", lineHeight: 1.05 }}>{t.s03_heading}</h3>
          </div>
          <div style={{ fontSize: 19, lineHeight: 1.65, color: "var(--ink-soft)" }}>
            <p style={{ marginBottom: 20 }}>{t.s03_body1}</p>
            <p style={{ marginBottom: 20 }}>{t.s03_body2}</p>
            <p>{t.s03_body3}</p>
          </div>
        </div>
      </section>

      {/* ── COMPANIES & EMPLOYEES ── */}
      <section style={{ padding: "100px 32px", maxWidth: 1440, margin: "0 auto", borderTop: "1px solid var(--line-soft)" }}>
        <div className="grid-detail">
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>{t.s04_eyebrow}</div>
            <h3 className="display" style={{ fontSize: "clamp(24px, 3vw, 40px)", lineHeight: 1.05 }}>{t.s04_heading}</h3>
          </div>
          <div style={{ fontSize: 19, lineHeight: 1.65, color: "var(--ink-soft)" }}>
            <p style={{ marginBottom: 20 }}>{t.s04_body1}</p>
            <p style={{ marginBottom: 20 }}>{t.s04_body2}</p>
            <p>{t.s04_body3}</p>
          </div>
        </div>
      </section>

      {/* ── RECALLS ── */}
      <section style={{ padding: "100px 32px", maxWidth: 1440, margin: "0 auto", borderTop: "1px solid var(--line-soft)" }}>
        <div className="grid-detail">
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>{t.s05_eyebrow}</div>
            <h3 className="display" style={{ fontSize: "clamp(24px, 3vw, 40px)", lineHeight: 1.05 }}>{t.s05_heading}</h3>
          </div>
          <div style={{ fontSize: 19, lineHeight: 1.65, color: "var(--ink-soft)" }}>
            <p style={{ marginBottom: 20 }}>{t.s05_body1}</p>
            <p>{t.s05_body2}</p>
          </div>
        </div>
      </section>

      {/* ── VACCINATIONS ── */}
      <section style={{ padding: "100px 32px", maxWidth: 1440, margin: "0 auto", borderTop: "1px solid var(--line-soft)" }}>
        <div className="grid-detail">
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>{t.s06_eyebrow}</div>
            <h3 className="display" style={{ fontSize: "clamp(24px, 3vw, 40px)", lineHeight: 1.05 }}>{t.s06_heading}</h3>
          </div>
          <div style={{ fontSize: 19, lineHeight: 1.65, color: "var(--ink-soft)" }}>
            <p style={{ marginBottom: 20 }}>{t.s06_body1}</p>
            <p>{t.s06_body2}</p>
          </div>
        </div>
      </section>

      {/* ── REPORTS ── */}
      <section style={{ padding: "100px 32px", maxWidth: 1440, margin: "0 auto", borderTop: "1px solid var(--line-soft)" }}>
        <div className="grid-detail">
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>{t.s07_eyebrow}</div>
            <h3 className="display" style={{ fontSize: "clamp(24px, 3vw, 40px)", lineHeight: 1.05 }}>{t.s07_heading}</h3>
          </div>
          <div style={{ fontSize: 19, lineHeight: 1.65, color: "var(--ink-soft)" }}>
            <p style={{ marginBottom: 20 }}>{t.s07_body1}</p>
            <p>{t.s07_body2}</p>
          </div>
        </div>
      </section>

      {/* ── CONTRACTS ── */}
      <section style={{ padding: "100px 32px", maxWidth: 1440, margin: "0 auto", borderTop: "1px solid var(--line-soft)" }}>
        <div className="grid-detail">
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>{t.s08_eyebrow}</div>
            <h3 className="display" style={{ fontSize: "clamp(24px, 3vw, 40px)", lineHeight: 1.05 }}>{t.s08_heading}</h3>
          </div>
          <div style={{ fontSize: 19, lineHeight: 1.65, color: "var(--ink-soft)" }}>
            <p style={{ marginBottom: 20 }}>{t.s08_body1}</p>
            <p>{t.s08_body2}</p>
          </div>
        </div>
      </section>

      {/* ── SECURITY ── */}
      <section style={{ padding: "100px 32px", maxWidth: 1440, margin: "0 auto", borderTop: "1px solid var(--line-soft)" }}>
        <div className="grid-detail">
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>{t.s09_eyebrow}</div>
            <h3 className="display" style={{ fontSize: "clamp(24px, 3vw, 40px)", lineHeight: 1.05 }}>{t.s09_heading}</h3>
          </div>
          <div style={{ fontSize: 19, lineHeight: 1.65, color: "var(--ink-soft)" }}>
            <p style={{ marginBottom: 20 }}>{t.s09_body1}</p>
            <p style={{ marginBottom: 20 }}>{t.s09_body2}</p>
            <p>{t.s09_body3}</p>
          </div>
        </div>
      </section>

      {/* ── ACCESS & SUBSCRIPTION ── */}
      <section style={{ padding: "100px 32px", maxWidth: 1440, margin: "0 auto", borderTop: "1px solid var(--line-soft)" }}>
        <div className="grid-detail">
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>{t.s10_eyebrow}</div>
            <h3 className="display" style={{ fontSize: "clamp(24px, 3vw, 40px)", lineHeight: 1.05 }}>{t.s10_heading}</h3>
          </div>
          <div style={{ fontSize: 19, lineHeight: 1.65, color: "var(--ink-soft)" }}>
            <p style={{ marginBottom: 20 }}>{t.s10_body1}</p>
            <p style={{ marginBottom: 20 }}>{t.s10_body2}</p>
            <p>{t.s10_body3}</p>
          </div>
        </div>
      </section>

      {/* ── HR PORTAL & IRIS ── */}
      <section style={{ padding: "100px 32px", maxWidth: 1440, margin: "0 auto", borderTop: "1px solid var(--line-soft)" }}>
        <div className="grid-detail">
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>{t.s11_eyebrow}</div>
            <h3 className="display" style={{ fontSize: "clamp(24px, 3vw, 40px)", lineHeight: 1.05 }}>{t.s11_heading}</h3>
          </div>
          <div style={{ fontSize: 19, lineHeight: 1.65, color: "var(--ink-soft)" }}>
            <p style={{ marginBottom: 20 }}>{t.s11_body1}</p>
            <p>{t.s11_body2}</p>
          </div>
        </div>
      </section>

      {/* ── FEATURE GRID ── */}
      <section style={{ padding: "100px 32px", maxWidth: 1440, margin: "0 auto", borderTop: "1px solid var(--line-soft)" }}>
        <div className="eyebrow" style={{ marginBottom: 48 }}>{t.featureLabel}</div>
        <div className="grid-4col" style={{ gap: 2 }}>
          {t.features.map((item) => (
            <div key={item.label} style={{ background: "var(--paper-tint)", padding: "32px 28px", borderLeft: "2px solid var(--buzomed, #4A90C4)" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.6, marginBottom: 10 }}>
                {item.label}
              </div>
              <div style={{ fontSize: 16, lineHeight: 1.45 }}>{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "100px 32px", maxWidth: 1440, margin: "0 auto", borderTop: "1px solid var(--line-soft)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 32 }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 16 }}>{t.ctaEyebrow}</div>
          <h3 className="display" style={{ fontSize: "clamp(28px, 4vw, 56px)", lineHeight: 1.0 }}>
            {t.ctaHeading}<br />
            <em style={{ fontStyle: "italic", fontWeight: 500, fontVariationSettings: "'opsz' 144, 'wght' 500" }}>
              {t.ctaSubheading}
            </em>
          </h3>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
          <a href="https://www.buzomed.com" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", padding: "20px 40px", background: "var(--ink)", color: "var(--paper)", fontFamily: "var(--font-mono)", fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            {t.ctaButton}
          </a>
          <a href="https://www.buzomed.com/contact" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", padding: "20px 40px", border: "1px solid var(--ink)", color: "var(--ink)", fontFamily: "var(--font-mono)", fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            {t.ctaContact}
          </a>
          <Link href="/work" style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.6 }}>
            {t.ctaBack}
          </Link>
        </div>
      </section>
    </div>
  );
}
