"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/lib/icons";
import { arrow, chip, input } from "@/lib/styles";
import { Note } from "./ui";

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
      <div className="relative max-w-2xl" role="search">
        <Icon name="search" className="pointer-events-none absolute top-1/2 left-5 size-6 -translate-y-1/2 text-brand" />
        <label htmlFor="guide-q" className="sr-only">Search guides</label>
        <input
          id="guide-q"
          type="search"
          className={`${input} min-h-16 pl-14 text-lg`}
          placeholder="Try “check out” or “salary”"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoComplete="off"
        />
      </div>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Show guides for">
        <button type="button" className={chip} aria-pressed={!role} onClick={() => setRole(null)}>All</button>
        {groups.map((g) => (
          <button key={g.id} type="button" className={chip} aria-pressed={role === g.id} onClick={() => setRole(role === g.id ? null : g.id)}>{g.name}</button>
        ))}
      </div>
      <p className="mt-5" aria-live="polite">
        {words.length || role ? `${shown.length} guide${shown.length === 1 ? "" : "s"} found` : `${items.length} guides`}
      </p>

      <div className="mt-10 grid gap-16">
        {groups.map((g) => {
          const list = shown.filter((it) => it.group === g.id);
          if (!list.length) return null;
          return (
            <section key={g.id} aria-labelledby={`gg-${g.id}`} className="grid gap-5 lg:grid-cols-[300px_1fr] lg:gap-12">
              <h2 id={`gg-${g.id}`} className="text-3xl leading-tight tracking-tight lg:sticky lg:top-28 lg:self-start">{g.name}</h2>
              <ul className="border-t border-line">
                {list.map((it) => (
                  <li key={it.slug} className="animate-pop border-b border-line">
                    <Link href={`/guides/${it.slug}/`} className="group/btn flex items-center gap-5 rounded-xl py-4 transition-all duration-300 ease-out-soft hover:bg-mist hover:px-4">
                      <span className="min-w-0 flex-1">
                        <strong className="block text-xl leading-snug transition-colors group-hover/btn:text-brand">{it.title}</strong>
                        <span className="mt-0.5 block leading-snug">{it.purpose}</span>
                      </span>
                      <Icon name="arrowRight" className={`${arrow} text-brand`} />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        {shown.length === 0 && (
          <Note icon="search">
            No guide matches “{q}”. Try a simpler word, or <Link className="link" href="/contact/">ask us</Link>. We&apos;re happy to help.
          </Note>
        )}
      </div>
    </>
  );
}
