"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/lib/icons";
import { arrow, arrowLink } from "@/lib/styles";
import { Screenshot } from "./Screenshot";

// items: [{ slug, name, icon, short, shot: { file, caption, frame } }]
// Wide screens: list on the left, screen on the right. Phones: an accordion..
export default function FeatureExplorer({ items }) {
  const [open, setOpen] = useState(items[0].slug);

  // On phones the part above closes, so bring the tapped name back to the top of the screen.
  const choose = (slug, el) => {
    setOpen(slug);
    if (!window.matchMedia("(min-width: 1024px)").matches) requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
  };

  return (
    <ul className="relative lg:min-h-[620px]">
      {items.map((f) => {
        const on = open === f.slug;
        return (
          <li key={f.slug} className="border-b border-line lg:w-[360px] lg:border-0">
            <button
              type="button" aria-expanded={on} aria-controls={`fx-${f.slug}`} onClick={(e) => choose(f.slug, e.currentTarget)}
              className="group/btn flex min-h-16 w-full scroll-mt-24 items-center gap-4 py-2.5 text-left text-[1.4rem] leading-tight font-semibold tracking-tight text-ink transition duration-300 ease-out-soft hover:text-brand aria-expanded:text-brand lg:text-[1.55rem] lg:text-ink/55 lg:hover:translate-x-1 lg:aria-expanded:translate-x-2"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition duration-300 group-aria-expanded/btn:bg-brand group-aria-expanded/btn:text-white"><Icon name={f.icon} /></span>
              <span>{f.name}</span>
              <Icon name="chevronDown" className="ml-auto size-5 shrink-0 transition-transform duration-300 group-aria-expanded/btn:rotate-180 lg:hidden" />
            </button>
            <div id={`fx-${f.slug}`} hidden={!on} className="animate-pop pb-7 lg:absolute lg:inset-y-0 lg:right-0 lg:left-[410px] lg:pb-0">
              <div className="flex h-full flex-col rounded-card border border-line bg-mist p-5 md:p-9">
                <p className="max-w-[36em] text-lg leading-snug">{f.short}</p>
                <Link href={`/features/${f.slug}/`} className={`${arrowLink} mt-2 mb-5 self-start`}>
                  See the steps <span className="sr-only">for {f.name}</span> <Icon name="arrowRight" className={arrow} />
                </Link>
                <div className="m-auto w-full"><Screenshot {...f.shot} showCaption={false} small /></div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
