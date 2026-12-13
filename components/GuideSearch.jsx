"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/lib/icons";

// items: [{ slug, title, purpose, group, search }]  groups: [{ id, name }]
export default function GuideSearch({ items, groups }) {
  const [q, setQ] = useState("");
  const [role, setRole] = useState(null);
  const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);

  const shown = useMemo(
    () => items.filter((it) => (!role || it.group === role) && words.every((w) => it.search.includes(w))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q, role, items]
  );

  return (
    <>
      <div className="search-box" role="search">
        <Icon name="search" />
        <label htmlFor="guide-q" className="sr-only">Search guides</label>
        <input
          id="guide-q"
          type="search"
          placeholder="Search guides, e.g. check out, UPI, salary"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoComplete="off"
        />
      </div>
      <div className="chips" role="group" aria-label="Show guides for">
        <button type="button" aria-pressed={!role} onClick={() => setRole(null)}>All</button>
        {groups.map((g) => (
          <button key={g.id} type="button" aria-pressed={role === g.id} onClick={() => setRole(role === g.id ? null : g.id)}>{g.name}</button>
        ))}
      </div>
      <p className="result-count" aria-live="polite">
        {words.length || role ? `${shown.length} guide${shown.length === 1 ? "" : "s"} found` : `${items.length} guides`}
      </p>

      <div className="mt-24">
        {groups.map((g) => {
          const list = shown.filter((it) => it.group === g.id);
          if (!list.length) return null;
          return (
            <section key={g.id} className="guide-group" aria-labelledby={`gg-${g.id}`}>
              <h2 id={`gg-${g.id}`}>{g.name}</h2>
              <ul className="guide-list">
                {list.map((it) => (
                  <li key={it.slug} className="guide-item">
                    <Link href={`/guides/${it.slug}/`}>
                      <Icon name="book" />
                      <span>
                        <strong>{it.title}</strong>
                        <small>{it.purpose}</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        {words.length > 0 && shown.length === 0 && (
          <div className="note note-blue">
            <Icon name="search" />
            <p>
              No guide matches “{q}”. Try a simpler word, or <Link href="/contact/">ask us</Link> — we&apos;re happy to help.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
