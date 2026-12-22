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

const iconBtn = "grid size-11 place-items-center rounded-xl border border-line bg-white text-ink transition hover:border-ink active:scale-95";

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
      <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-lg">
        <div className={`${wrap} flex h-16 items-center gap-6`}>
          <Logo />
          <nav className="mx-auto hidden lg:block" aria-label="Main">
            <ul className="flex gap-0.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className="relative inline-flex min-h-10 items-center px-3 text-[.95rem] font-medium text-body transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100 aria-[current]:text-ink aria-[current]:after:scale-x-100"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <a className="hidden min-h-11 items-center gap-2 px-2 text-[.95rem] font-semibold text-ink transition hover:text-accent xl:inline-flex" href={`tel:${site.phoneTel}`}>
              <Icon name="phone" className="size-4.5 text-accent" /> {site.phoneDisplay}
            </a>
            <span className="hidden sm:block"><Link className={btn("primary", "sm")} href="/contact/">Book a demo</Link></span>
            <button ref={btnRef} type="button" className={`${iconBtn} lg:hidden`} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
              <Icon name="menu" className="size-5" />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[55]" id="mobile-menu">
          <div className="absolute inset-0 animate-fade bg-dark/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div
            className="absolute inset-y-0 right-0 flex w-[min(88vw,380px)] animate-drawer flex-col overflow-y-auto rounded-l-3xl bg-paper px-5 pt-3 pb-6 shadow-2xl"
            role="dialog" aria-modal="true" aria-label="Menu" ref={panelRef}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button type="button" className={iconBtn} onClick={() => setOpen(false)}>
                <Icon name="x" className="size-5" />
                <span className="sr-only">Close menu</span>
              </button>
            </div>
            <nav aria-label="Mobile" className="my-5">
              <ul className="grid gap-1">
                {mobileLinks.map((n, i) => {
                  const on = n.href === "/" ? pathname === "/" : isActive(n.href);
                  return (
                    <li key={n.href} className="animate-pop" style={{ animationDelay: `${60 + i * 30}ms` }}>
                      <Link href={n.href} onClick={() => setOpen(false)} aria-current={on ? "page" : undefined} className="flex min-h-12 items-center justify-between rounded-xl px-3 text-lg font-semibold text-ink transition hover:bg-mist aria-[current]:bg-mist aria-[current]:text-accent-ink">
                        {n.label} <Icon name="chevronRight" className="size-5 text-body/50" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="mt-auto grid gap-2.5">
              <Link className={btn("primary", "lg")} href="/contact/" onClick={() => setOpen(false)}>Book a free demo</Link>
              <a className={btn("outline", "lg")} href={`tel:${site.phoneTel}`}><Icon name="phone" className="size-5" /> {site.phoneDisplay}</a>
              {site.companySite && (
                <a className="mt-1 inline-flex min-h-11 items-center gap-2 text-[.95rem]" href={site.companySite}>
                  <Icon name="arrowLeft" className="size-4.5" /> Back to {site.companyName}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
