"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/lib/icons";
import { arrow, arrowLink, chip } from "@/lib/styles";
import { CheckList, Note } from "./ui";

export default function RoleTabs({ roles, guideTitles }) {
  const [active, setActive] = useState(roles[0].id);
  const tabRefs = useRef({});

  // Open the role named in the URL (e.g. /roles/#manager)
  useEffect(() => {
    const pick = () => {
      const id = window.location.hash.slice(1);
      if (!roles.some((r) => r.id === id)) return;
      setActive(id);
      // The role's panel was hidden when the page opened, so the browser could not scroll to it.
      requestAnimationFrame(() => document.getElementById(`tab-${id}`)?.scrollIntoView({ block: "start", behavior: "instant" }));
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [roles]);

  const select = (id, focus) => {
    setActive(id);
    history.replaceState(null, "", `#${id}`);
    if (focus) tabRefs.current[id]?.focus();
  };

  const onKey = (e, i) => {
    let n = null;
    if (e.key === "ArrowRight") n = (i + 1) % roles.length;
    if (e.key === "ArrowLeft") n = (i - 1 + roles.length) % roles.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = roles.length - 1;
    if (n !== null) {
      e.preventDefault();
      select(roles[n].id, true);
    }
  };

  return (
    <>
      <div data-clip className="-mx-5 flex gap-2 overflow-x-auto px-5 pt-1 pb-4 [scrollbar-width:thin] sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Choose a role">
        {roles.map((r, i) => (
          <button
            key={r.id}
            ref={(el) => { tabRefs.current[r.id] = el; }}
            type="button"
            role="tab"
            id={`tab-${r.id}`}
            aria-selected={active === r.id}
            aria-controls={`panel-${r.id}`}
            tabIndex={active === r.id ? 0 : -1}
            className={`${chip} scroll-mt-14`}
            onClick={() => select(r.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <Icon name={r.icon} className="size-5" /> {r.name}
          </button>
        ))}
      </div>
      {roles.map((r) => (
        <section
          key={r.id}
          id={`panel-${r.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${r.id}`}
          hidden={active !== r.id}
          className="mt-3 animate-pop rounded-card border border-line bg-white p-6 shadow-[0_20px_50px_-34px_rgb(15_23_42/.35)] md:p-12"
          tabIndex={0}
        >
          {/* anchor target for /roles/#<id> links */}
          <span id={r.id} className="block scroll-mt-40" />
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <span className="grid size-16 place-items-center rounded-2xl bg-brand text-white shadow-[0_10px_22px_-10px_rgb(37_99_235/.7)]"><Icon name={r.icon} className="size-8" /></span>
              <h2 className="h-section mt-5">{r.name}</h2>
              <p className="mt-3 text-lg leading-snug md:text-xl">{r.summary}</p>
              <p className={`mt-5 inline-block rounded-lg px-3 py-1 font-semibold ${r.signsIn ? "bg-brand-soft text-brand-deep" : "bg-slate-200 text-slate-800"}`}>{r.signsIn ? "Signs in to the app" : "No sign-in needed"}</p>
            </div>
            <div>
              <h3 className="mb-4 text-2xl">What they do</h3>
              <CheckList items={r.does} />
              {r.cannot && <Note tone="warn" icon="lock" className="mt-6">{r.cannot}</Note>}
              <h3 className="mt-8 mb-2 text-2xl">Guides for this role</h3>
              <ul>
                {r.guides.map((g) => (
                  <li key={g}><Link className={arrowLink} href={`/guides/${g}/`}>{guideTitles[g]} <Icon name="arrowRight" className={arrow} /></Link></li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
