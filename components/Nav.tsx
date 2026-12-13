"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/work", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname() ?? "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className={`site-nav${scrolled || menuOpen ? " scrolled" : ""}`}>
        <div className="wrap nav-inner">
          <Link href="/" aria-label="Verumsell home" style={{ display: "flex", alignItems: "center", position: "relative", zIndex: 200 }}>
            <img src="/brand/verumsell-logo-black.png" alt="Verumsell" style={{ height: 24, width: "auto", display: "block" }} />
          </Link>

          <nav className="nav-links" aria-label="Main">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
            <Link href="/contact" className="btn">
              Contact
            </Link>
          </nav>

          <button
            className={`nav-toggle${menuOpen ? " open" : ""}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
            style={{ position: "relative", zIndex: 200 }}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`nav-mobile-overlay${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
        <Link href="/" tabIndex={menuOpen ? 0 : -1}>Home</Link>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} tabIndex={menuOpen ? 0 : -1}>
            {l.label}
          </Link>
        ))}
        <Link href="/contact" className="btn" tabIndex={menuOpen ? 0 : -1}>
          Contact
        </Link>
      </div>
    </>
  );
}
