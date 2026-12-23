import Link from "next/link";
import CookieSettingsButton from "./CookieSettingsButton";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-top">
          <div>
            <img
              src="/brand/verumsell-logo-white.png"
              alt="Verumsell"
              style={{ height: 24, width: "auto", display: "block" }}
            />
            <p>
              Software for the regulated parts of running a company — built in Timișoara for Romania and the
              DACH region.
            </p>
          </div>

          <div className="footer-col">
            <h4>Products</h4>
            <ul>
              <li><Link href="/work/buzomed">Buzomed</Link></li>
              <li><Link href="/work/ged">GED</Link></li>
              <li><Link href="/work/statura-labs-dynamics">Statura Labs Dynamics</Link></li>
              <li><Link href="/work/custos">Custos</Link></li>
              <li><Link href="/work/verumcrew">Verumcrew</Link></li>
              <li><a href="https://worldlegalservice.com" target="_blank" rel="noreferrer">WLS</a></li>
              <li><Link href="/work/vivo">Vivo</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Studio</h4>
            <ul>
              <li><Link href="/work">All products</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/journal">Journal</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><a href="mailto:colinbuzoianu@verumsell.com">colinbuzoianu@verumsell.com</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><Link href="/privacy">Privacy policy</Link></li>
              <li><Link href="/cookies">Cookie policy</Link></li>
              <li><Link href="/terms">Terms of use</Link></li>
              <li><CookieSettingsButton /></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Verumsell SRL, Timișoara, Romania</span>
          <span>CUI 51132090</span>
        </div>
      </div>
    </footer>
  );
}
