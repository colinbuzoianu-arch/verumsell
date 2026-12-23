import type { Metadata } from "next";
import { headers } from "next/headers";
import "@fontsource-variable/schibsted-grotesk";
import "@fontsource-variable/source-serif-4/opsz.css";
import "@fontsource-variable/source-serif-4/opsz-italic.css";
import "../styles/globals.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Analytics from "../components/Analytics";
import CookieConsent from "../components/CookieConsent";

export const metadata: Metadata = {
  title: "Verumsell — software built on real expertise",
  description:
    "Verumsell builds compliance and safety software for occupational medicine, workplace safety, safety deadlines and AI agents, plus an AI sales team for finding B2B clients.",
  metadataBase: new URL("https://www.verumsell.com"),
  openGraph: {
    title: "Verumsell — software built on real expertise",
    description:
      "Compliance and safety software for Romania and the DACH region.",
    url: "https://www.verumsell.com",
    siteName: "Verumsell",
    type: "website",
  },
  icons: { icon: "/brand/verumsell-square.jpg" },
};

// Routes whose primary content is Romanian, so the server-rendered <html lang>
// must be "ro" rather than the site default of "en".
const RO_PATHS = new Set(["/work/buzomed"]);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = headers().get("x-pathname") ?? "";
  const lang = RO_PATHS.has(pathname) ? "ro" : "en";

  return (
    <html lang={lang}>
      <body>
        {/* Google Analytics is only ever injected client-side, and only once
            the visitor has opted in via the cookie banner. Nothing is
            requested from Google before that. See components/Analytics.tsx
            and lib/consent.ts. */}
        <Analytics />
        <Nav />
        <main style={{ position: "relative", zIndex: 2 }}>{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
