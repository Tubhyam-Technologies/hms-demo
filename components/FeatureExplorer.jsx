"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/lib/icons";
import { Screenshot } from "./Screenshot";

// items: [{ slug, name, icon, short, shot: { file, caption, frame } }]
// Wide screens: list on the left, screen on the right. Phones: an accordion.
export default function FeatureExplorer({ items }) {
  const [open, setOpen] = useState(items[0].slug);
  return (
    <ul className="fx">
      {items.map((f) => {
        const on = open === f.slug;
        return (
          <li key={f.slug}>
            <button type="button" className="fx-btn" aria-expanded={on} aria-controls={`fx-${f.slug}`} onClick={() => setOpen(f.slug)}>
              <Icon name={f.icon} /> <span>{f.name}</span> <Icon name="chevronRight" className="icon icon-sm fx-arrow" />
            </button>
            <div id={`fx-${f.slug}`} className="fx-panel" hidden={!on}>
              <div className="fx-text">
                <p>{f.short}</p>
                <Link href={`/features/${f.slug}/`} className="text-link">
                  See the steps <span className="sr-only">for {f.name}</span> <Icon name="arrowRight" className="icon icon-sm" />
                </Link>
              </div>
              <Screenshot {...f.shot} showCaption={false} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
