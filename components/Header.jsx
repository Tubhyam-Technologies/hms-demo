"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import site from "@/site.config";
import { Icon } from "@/lib/icons";
import { Logo } from "./Logo";

export const NAV = [
  { href: "/features/", label: "Features" },
  { href: "/roles/", label: "Who it's for" },
  { href: "/guides/", label: "Guides" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/security/", label: "Security" },
  { href: "/faq/", label: "FAQ" },
];

export default function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const panelRef = useRef(null);

  const isActive = (href) => pathname === href || pathname.startsWith(href);

  // Close drawer on route change
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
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
      btnRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="topbar">
        <div className="container topbar-in">
          <a className="back-link" href={site.companySite}>
            <Icon name="arrowLeft" className="icon icon-sm" /> {site.companyName}
          </a>
          <a className="topbar-phone" href={`tel:${site.phoneTel}`}>
            <Icon name="phone" className="icon icon-sm" /> {site.phoneDisplay}
          </a>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-in">
          <Logo />
          <nav className="nav-desktop" aria-label="Main">
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-cta">
            <Link className="btn btn-accent btn-sm" href="/contact/">Book a demo</Link>
            <a className="btn btn-outline btn-sm" href={site.appUrl}>Sign in</a>
          </div>
          <button
            ref={btnRef}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Icon name="menu" />
            <span className="sr-only">Open menu</span>
          </button>
        </div>
      </header>

      {open && (
        <div className="drawer" id="mobile-menu">
          <div className="drawer-backdrop" onClick={() => setOpen(false)} />
          <div className="drawer-panel" role="dialog" aria-modal="true" aria-label="Menu" ref={panelRef}>
            <div className="drawer-head">
              <Logo />
              <button type="button" className="menu-btn" onClick={() => setOpen(false)}>
                <Icon name="x" />
                <span className="sr-only">Close menu</span>
              </button>
            </div>
            <nav aria-label="Mobile">
              <ul className="drawer-nav">
                <li><Link href="/" aria-current={pathname === "/" ? "page" : undefined}>Home</Link></li>
                {NAV.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined}>
                      {n.label}
                      <Icon name="chevronRight" className="icon icon-sm" />
                    </Link>
                  </li>
                ))}
                <li><Link href="/getting-started/">Getting started<Icon name="chevronRight" className="icon icon-sm" /></Link></li>
              </ul>
            </nav>
            <div className="drawer-cta">
              <Link className="btn btn-accent btn-block" href="/contact/">Book a demo</Link>
              <a className="btn btn-outline btn-block" href={site.appUrl}>Sign in</a>
            </div>
            <a className="drawer-back" href={site.companySite}>
              <Icon name="arrowLeft" className="icon icon-sm" /> Back to {site.companyName}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
