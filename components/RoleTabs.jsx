"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/lib/icons";
import { Md } from "@/lib/md";

export default function RoleTabs({ roles, guideTitles }) {
  const [active, setActive] = useState(roles[0].id);
  const tabRefs = useRef({});

  // Open the role named in the URL (e.g. /roles/#manager)
  useEffect(() => {
    const pick = () => {
      const id = window.location.hash.slice(1);
      if (roles.some((r) => r.id === id)) setActive(id);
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
      <div className="tabs" role="tablist" aria-label="Choose a role">
        {roles.map((r, i) => (
          <button
            key={r.id}
            ref={(el) => (tabRefs.current[r.id] = el)}
            type="button"
            role="tab"
            id={`tab-${r.id}`}
            aria-selected={active === r.id}
            aria-controls={`panel-${r.id}`}
            tabIndex={active === r.id ? 0 : -1}
            className="tab"
            onClick={() => select(r.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <Icon name={r.icon} className="icon icon-sm" /> {r.name}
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
          className="role-panel"
          tabIndex={0}
        >
          {/* anchor target for /roles/#<id> links */}
          <span id={r.id} />
          <div className="role-head">
            <span className="card-icon"><Icon name={r.icon} /></span>
            <div>
              <h2>{r.name}</h2>
              <span className={`pill${r.signsIn ? "" : " pill-grey"}`}>{r.signsIn ? "Signs in to the app" : "No sign-in needed"}</span>
            </div>
          </div>
          <p className="lead">{r.summary}</p>
          <h3>What they do</h3>
          <ul className="check-list">
            {r.does.map((d, i) => (
              <li key={i}><Icon name="check" /><span><Md>{d}</Md></span></li>
            ))}
          </ul>
          {r.cannot && (
            <div className="note">
              <Icon name="lock" />
              <p>{r.cannot}</p>
            </div>
          )}
          <h3 className="mt-24">Guides for this role</h3>
          <ul className="check-list">
            {r.guides.map((g) => (
              <li key={g}><Icon name="book" /><Link href={`/guides/${g}/`}>{guideTitles[g]}</Link></li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
