"use client";

import { useState } from "react";

const EMAIL = "colinbuzoianu@verumsell.com";

const REASONS = [
  {
    title: "A demo or a pilot",
    desc: "See Buzomed, GED or Statura Labs Dynamics with someone who knows the regulations behind them, or run a pilot at one of your sites.",
  },
  {
    title: "A licence",
    desc: "Subscriptions are agreed per company and invoiced against a contract. Say how many employees or sites you have and which product you are looking at.",
  },
  {
    title: "Something built for you",
    desc: "A few projects a year where a company has the expertise and needs it turned into software. Best when the problem sits close to compliance, safety or AI governance.",
  },
];

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the mailto link still works */
    }
  };

  return (
    <>
      <section className="wrap page-head">
        <div className="kicker">
          <span className="bar" aria-hidden />
          Contact
        </div>
        <h1 className="page-title">Write to Colin.</h1>
        <p className="lede">
          Every message is read and answered by the founder. Romanian, German and English are all fine.
        </p>

        <div className="contact-box">
          <a className="cta-mail link" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <button type="button" className="btn btn-ghost" onClick={copy} aria-live="polite">
            {copied ? "Copied" : "Copy address"}
          </button>
        </div>
        <p className="small" style={{ marginTop: 16 }}>Verumsell SRL, Bvd. 16 Decembrie 1989, nr. 11, 300200 Timișoara, Romania</p>
      </section>

      <section className="wrap sec rule-top">
        <div className="sec-grid">
          <h2>What to write about</h2>
          <ul className="def-list">
            {REASONS.map((r) => (
              <li key={r.title}>
                <strong>{r.title}</strong>
                <span>{r.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div style={{ height: 32 }} />
    </>
  );
}
