"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import site from "@/site.config";
import { Icon } from "@/lib/icons";
import { btn, wrap } from "@/lib/styles";
import { Logo } from "./Logo";

export const NAV = [
  { href: "/features/", label: "Features" },
  { href: "/roles/", label: "Who it's for" },
  { href: "/guides/", label: "Guides" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/security/", label: "Security" },
  { href: "/faq/", label: "FAQ" },
];

const iconBtn = "grid size-12 place-items-center rounded-xl transition active:scale-95";

export default function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const panelRef = useRef(null);

  const isActive = (href) => pathname === href || pathname.startsWith(href);

  // Close the menu when the page changes
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const opener = btnRef.current;
    const focusables = () => panel.querySelectorAll("a[href], button");
    focusables()[0]?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") {
        const els = focusables();
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  const mobileLinks = [{ href: "/", label: "Home" }, ...NAV, { href: "/getting-started/", label: "Getting started" }];

  return (
    <>
      <a className="absolute -top-20 left-2 z-[60] rounded-xl bg-brand px-4 py-3 text-white focus:top-2" href="#main">Skip to content</a>
      <header className="lg:header-line sticky top-0 z-50 bg-brand lg:bg-white/90 lg:backdrop-blur-lg">
        <div className={`${wrap} flex min-h-16 items-center gap-6 lg:min-h-19`}>
          <Logo onBlue />
          <nav className="mx-auto hidden lg:block" aria-label="Main">
            <ul className="flex gap-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className="relative inline-flex min-h-11 items-center px-3 font-medium text-ink after:absolute after:inset-x-3 after:bottom-1.5 after:h-[3px] after:origin-left after:scale-x-0 after:rounded-full after:bg-lamp after:transition-transform after:duration-300 after:ease-out-soft hover:after:scale-x-100 aria-[current]:after:scale-x-100"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <a className="hidden min-h-11 items-center gap-2 px-3 font-medium text-ink transition hover:text-brand xl:inline-flex" href={`tel:${site.phoneTel}`}>
              <Icon name="phone" className="size-5 text-brand" /> {site.phoneDisplay}
            </a>
            <span className="hidden sm:block"><Link className={btn("lamp", "sm")} href="/contact/">Book a demo</Link></span>
            <button ref={btnRef} type="button" className={`${iconBtn} -mr-1.5 bg-white/15 text-white hover:bg-white/25 lg:hidden`} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
              <Icon name="menu" />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[55]" id="mobile-menu">
          <div className="absolute inset-0 animate-fade bg-ink/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div
            className="absolute inset-y-0 right-0 flex w-[min(90vw,380px)] animate-drawer flex-col overflow-y-auto rounded-l-panel bg-white px-6 pt-3.5 pb-6"
            role="dialog" aria-modal="true" aria-label="Menu" ref={panelRef}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button type="button" className={`${iconBtn} bg-mist text-ink hover:bg-brand-soft`} onClick={() => setOpen(false)}>
                <Icon name="x" />
                <span className="sr-only">Close menu</span>
              </button>
            </div>
            <nav aria-label="Mobile" className="my-5">
              <ul>
                {mobileLinks.map((n, i) => {
                  const on = n.href === "/" ? pathname === "/" : isActive(n.href);
                  return (
                    <li key={n.href} className="animate-pop" style={{ animationDelay: `${80 + i * 35}ms` }}>
                      <Link href={n.href} onClick={() => setOpen(false)} aria-current={on ? "page" : undefined} className="flex min-h-13 items-center justify-between text-2xl font-semibold tracking-tight text-ink aria-[current]:text-brand">
                        {n.label} <Icon name="chevronRight" className="size-5 text-body/60" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="mt-auto grid gap-2.5">
              <Link className={btn("lamp", "lg")} href="/contact/" onClick={() => setOpen(false)}>Book a free demo</Link>
              <a className={btn("soft")} href={`tel:${site.phoneTel}`}><Icon name="phone" className="size-5" /> {site.phoneDisplay}</a>
              <a className="mt-1 inline-flex min-h-11 items-center gap-2" href={site.companySite}>
                <Icon name="arrowLeft" className="size-5" /> Back to {site.companyName}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
