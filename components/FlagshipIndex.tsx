"use client";

import Link from "next/link";
import { useState } from "react";

export interface Flagship {
  slug: string;
  name: string;
  forWhom: string;
  headline: string;
  summary: string;
  points: string[];
  status: { kind: "live" | "pilot" | "dev"; label: string };
  accent: string;
  logo?: string;
  href: string;
  /** The product's own website, linked next to the page about it. */
  site?: { label: string; href: string };
}

export default function FlagshipIndex({ items }: { items: Flagship[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="findex">
      <ul className="findex-list" role="tablist" aria-label="Main products">
        {items.map((it, i) => {
          const selected = i === active;
          return (
            <li key={it.slug} className="findex-item" style={{ ["--accent" as string]: it.accent }}>
              <button
                type="button"
                role="tab"
                id={`tab-${it.slug}`}
                aria-selected={selected}
                aria-controls={`panel-${it.slug}`}
                className="findex-btn"
                onClick={() => setActive(i)}
              >
                <span className="findex-name">
                  {it.name}
                  <span className="findex-for">{it.forWhom}</span>
                </span>
                <span className="findex-mark" aria-hidden />
              </button>
              {/* mobile: the panel opens under its own row */}
              {selected && (
                <div className="findex-acc">
                  <Card item={it} />
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <div
        className="findex-panel"
        role="tabpanel"
        id={`panel-${current.slug}`}
        aria-labelledby={`tab-${current.slug}`}
      >
        <Card key={current.slug} item={current} />
      </div>
    </div>
  );
}

function Card({ item }: { item: Flagship }) {
  return (
    <article className="findex-card" style={{ ["--accent" as string]: item.accent }}>
      <div className="findex-card-top">
        <span className="status" data-s={item.status.kind}>
          {item.status.label}
        </span>
        {item.logo && <img src={item.logo} alt="" aria-hidden />}
      </div>
      <h3>{item.headline}</h3>
      <p>{item.summary}</p>
      <ul className="findex-points">
        {item.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <div className="findex-card-foot">
        <Link href={item.href} className="btn">
          Read about {item.name}
          <span className="bar" aria-hidden />
        </Link>
        {item.site && (
          <a href={item.site.href} className="link" target="_blank" rel="noopener">
            {item.site.label}
          </a>
        )}
      </div>
    </article>
  );
}
