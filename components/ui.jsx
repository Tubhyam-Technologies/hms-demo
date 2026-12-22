import Link from "next/link";
import { Icon } from "@/lib/icons";
import { Md } from "@/lib/md";
import { breadcrumbLd, JsonLd, waLink } from "@/lib/seo";
import { arrow, BED, btn, iconBox, lead as leadCls, wrap } from "@/lib/styles";
import { BED_STATUSES } from "@/content/bedStatuses";
import { WhatsAppIcon } from "./WhatsAppIcon";

export { Screenshot } from "./Screenshot";

/** Top of every inner page: soft blue background, breadcrumb, title and lead. */
export function PageHero({ title, lead, crumbs = [], visual, children }) {
  return (
    <section className="hero-bg relative overflow-hidden border-b border-line">
      <div className={`${wrap} relative grid items-center gap-x-14 gap-y-8 py-10 md:py-16 ${visual ? "md:grid-cols-[1.2fr_1fr]" : ""}`}>
        <div className="min-w-0 max-w-3xl">
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex flex-wrap items-center gap-x-1.5 text-sm font-medium">
                {[{ label: "Home", href: "/" }, ...crumbs].map((c, i) => (
                  <li key={c.label} className="flex items-center gap-1.5">
                    {i > 0 && <Icon name="chevronRight" className="size-3.5 text-body/50" />}
                    {c.href ? (
                      <Link className="inline-block py-1 text-body transition hover:text-accent" href={c.href}>{c.label}</Link>
                    ) : (
                      <span aria-current="page" className="text-accent-ink">{c.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <h1 className="h-page">{title}</h1>
          {lead && <p className={`${leadCls} mt-4 max-w-[36em]`}><Md>{lead}</Md></p>}
          {children}
        </div>
        {visual && <div className="min-w-0 animate-pop [animation-delay:.15s]">{visual}</div>}
      </div>
      {crumbs.length > 0 && <JsonLd data={breadcrumbLd(crumbs)} />}
    </section>
  );
}

export function SectionHead({ id, title, children, center = false, className = "" }) {
  return (
    <div className={`rise mb-10 max-w-[44rem] md:mb-14 ${center ? "mx-auto text-center" : ""} ${className}`}>
      <h2 id={id} className="h-section">{title}</h2>
      {children && <p className={`${leadCls} mt-4`}>{children}</p>}
    </div>
  );
}

// Keeps words like "check-in" on one line.
const KeepHyphens = ({ children }) =>
  children.split(/(\S+-\S+)/).map((w, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{w}</span> : w));

export function FeatureLink({ href, icon, title, children }) {
  return (
    <Link
      href={href}
      className="group/btn grid h-full grid-cols-[auto_1fr] content-start gap-x-4 rounded-card border border-line bg-white p-5 transition duration-300 ease-out-soft hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-[0_16px_36px_-18px_rgb(21_20_15/.3)] sm:flex sm:flex-col sm:p-6"
    >
      <span className={`${iconBox} transition-colors duration-300 group-hover/btn:bg-brand group-hover/btn:text-white`}><Icon name={icon} className="size-5.5" /></span>
      <h3 className="self-center text-lg leading-snug sm:mt-4 sm:self-auto"><KeepHyphens>{title}</KeepHyphens></h3>
      <p className="col-start-2 mt-1 text-[.98rem] sm:mt-2 sm:mb-4"><Md>{children}</Md></p>
      <span className="mt-auto hidden items-center gap-1.5 text-[.95rem] font-semibold text-brand sm:inline-flex">Learn more <Icon name="arrowRight" className={`${arrow} size-4.5`} /></span>
    </Link>
  );
}

const NOTE = {
  blue: ["bg-brand-soft/60 border-brand/15", "text-brand"],
  green: ["bg-green-50 border-green-200", "text-good"],
  warn: ["bg-amber-50 border-amber-200", "text-amber-700"],
};
export function Note({ tone = "blue", icon, title, children, className = "" }) {
  const [bg, fg] = NOTE[tone];
  return (
    <div className={`flex gap-4 rounded-card border p-5 ${bg} ${className}`}>
      {typeof icon === "string" ? <Icon name={icon} className={`mt-0.5 size-6 shrink-0 ${fg}`} /> : icon}
      <p className="min-w-0">{title && <strong className="mb-0.5 block">{title}</strong>}{children}</p>
    </div>
  );
}

export function CheckList({ items, icon = "check", className = "" }) {
  return (
    <ul className={`grid gap-3 ${className}`}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-1 grid size-5.5 shrink-0 place-items-center rounded-full bg-green-100 text-good"><Icon name={icon} className="size-3.5" /></span>
          <span className="min-w-0">{typeof it === "string" ? <Md>{it}</Md> : it}</span>
        </li>
      ))}
    </ul>
  );
}

export function NumSteps({ steps }) {
  return (
    <ol>
      {steps.map((s, i) => (
        <li key={i} className="relative flex gap-4 pb-5 not-last:before:absolute not-last:before:top-9 not-last:before:bottom-0 not-last:before:left-[17px] not-last:before:w-0.5 not-last:before:bg-line">
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full border border-brand/20 bg-brand-soft text-[.95rem] font-bold text-brand">{i + 1}</span>
          <span className="min-w-0 pt-1"><Md>{s}</Md></span>
        </li>
      ))}
    </ol>
  );
}

/** Three stages in order, as numbered cards. items: [{ title, text }] */
export function Path({ items }) {
  return (
    <ol className="rise-group grid gap-4 md:grid-cols-3">
      {items.map((s, i) => (
        <li key={s.title} className="relative rounded-card border border-line bg-white p-6 md:p-7">
          <span aria-hidden="true" className="grid size-11 place-items-center rounded-xl bg-brand text-lg font-bold text-white shadow-[0_8px_18px_-8px_rgb(43_74_203/.7)]">{i + 1}</span>
          <h3 className="mt-5 text-xl leading-snug">{s.title}</h3>
          <p className="mt-2">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function CtaBand({ title = "Start your 14-day free trial", text = "We set up your account and show you around. No payment needed to start." }) {
  return (
    <section className={`${wrap} py-16 md:py-24`}>
      <div className="on-dark rise relative isolate overflow-hidden rounded-[1.75rem] bg-ink px-6 py-12 text-center text-white md:px-16 md:py-18">
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_90%_at_100%_0%,rgb(232_80_28/.32),transparent_60%),radial-gradient(50%_80%_at_0%_100%,rgb(43_74_203/.45),transparent_60%)]" />
        <span aria-hidden="true" className="absolute -top-24 -left-24 -z-10 size-72 rounded-full border-[40px] border-white/6" />
        <h2 className="h-section mx-auto max-w-2xl text-white"><KeepHyphens>{title}</KeepHyphens></h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-[#cfcabb]">{text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link className={btn("accent", "lg")} href="/contact/">Book a free demo <Icon name="arrowRight" className={arrow} /></Link>
          <a className={btn("glass", "lg")} href={waLink("Hi, I want to know more about Hostel Saathi.")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="size-5" /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}

export function BedLegend() {
  return (
    <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 sm:gap-x-6 lg:grid-cols-3" aria-label="Bed status colours">
      {BED_STATUSES.map((s) => (
        <li key={s.key} className="flex items-start gap-2.5 sm:items-center sm:gap-3">
          <span className={`grid size-9 shrink-0 place-items-center rounded-xl text-white sm:size-11 ${BED[s.key].dot}`}><Icon name={s.icon} className="size-5" /></span>
          <span className="leading-tight"><strong className="block">{s.label}</strong><span className="text-[.95rem]">{s.note}</span></span>
        </li>
      ))}
    </ul>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      className="fixed right-4 bottom-4 z-40 grid size-13 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_24px_-6px_rgb(9_60_33/.55)] transition duration-200 hover:scale-110 active:scale-95 sm:right-5 sm:bottom-5 sm:size-14"
      href={waLink("Hi, I want to know more about Hostel Saathi.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon className="size-8" />
    </a>
  );
}
