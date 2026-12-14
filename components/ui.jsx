import Link from "next/link";
import { Icon } from "@/lib/icons";
import { Md } from "@/lib/md";
import { waLink } from "@/lib/seo";
import { arrow, BED, btn, lead as leadCls, panel, wrap } from "@/lib/styles";
import { BED_STATUSES } from "@/content/bedStatuses";
import { Facade } from "./Facade";
import { WhatsAppIcon } from "./WhatsAppIcon";

export { Screenshot } from "./Screenshot";

/** Top of every inner page. Without a `visual` it shows the hostel building. */
export function PageHero({ title, lead, crumbs = [], visual, children }) {
  return (
    <section className={`${panel} on-dark bg-night text-night-text`}>
      <div className={`${wrap} grid items-center gap-x-12 md:grid-cols-[1.25fr_1fr]`}>
        <div className="min-w-0 pt-7 pb-10 md:py-20">
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-baseline gap-x-2 text-base">
                {[{ label: "Home", href: "/" }, ...crumbs].map((c, i) => (
                  <li key={c.label} className={i ? "before:mr-2 before:text-white/60 before:content-['/']" : ""}>
                    {c.href ? (
                      <Link className="inline-block py-1 underline decoration-white/40 underline-offset-4 hover:text-white" href={c.href}>{c.label}</Link>
                    ) : (
                      <span aria-current="page">{c.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <h1 className="h-page text-white">{title}</h1>
          {lead && <p className={`${leadCls} mt-4 max-w-[36em] md:mt-5 [&_strong]:text-white`}><Md>{lead}</Md></p>}
          {children}
        </div>
        {visual ? (
          <div className="min-w-0 animate-pop pb-10 [animation-delay:.15s] md:py-12">{visual}</div>
        ) : (
          <Facade className="hidden self-end md:block" lit={42 + ((title.length * 7) % 40)} />
        )}
      </div>
    </section>
  );
}

export function SectionHead({ id, title, children, className = "" }) {
  return (
    <div className={`rise mb-10 max-w-[46rem] md:mb-14 ${className}`}>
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
      className="group/btn grid h-full grid-cols-[auto_1fr] content-start gap-x-4 rounded-2xl bg-mist p-5 transition duration-300 ease-out-soft hover:-translate-y-1 hover:bg-brand active:scale-[.98] sm:flex sm:flex-col sm:p-6"
    >
      <Icon name={icon} className="size-8 shrink-0 text-brand transition-colors duration-300 group-hover/btn:text-lamp" />
      <h3 className="self-center text-[1.3rem] leading-tight transition-colors sm:mt-5 sm:self-auto sm:text-[1.4rem] duration-300 group-hover/btn:text-white"><KeepHyphens>{title}</KeepHyphens></h3>
      <p className="col-start-2 mt-1 sm:mt-2 sm:mb-5 transition-colors duration-300 group-hover/btn:text-white group-hover/btn:[&_strong]:text-white"><Md>{children}</Md></p>
      <Icon name="arrowRight" className={`${arrow} mt-auto text-brand group-hover/btn:text-white max-sm:hidden`} />
    </Link>
  );
}

const NOTE = {
  blue: ["bg-mist", "text-brand"],
  green: ["bg-green-50", "text-good"],
  warn: ["bg-amber-50", "text-amber-800"],
};
export function Note({ tone = "blue", icon, title, children, className = "" }) {
  const [bg, fg] = NOTE[tone];
  return (
    <div className={`flex gap-4 rounded-2xl p-5 ${bg} ${className}`}>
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
          <Icon name={icon} className="mt-1 size-5 shrink-0 text-good" />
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
        <li key={i} className="relative flex gap-4 pb-5 not-last:before:absolute not-last:before:top-9 not-last:before:bottom-0 not-last:before:left-[17px] not-last:before:w-0.5 not-last:before:bg-brand-soft">
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-soft font-semibold text-brand-deep">{i + 1}</span>
          <span className="min-w-0 pt-1"><Md>{s}</Md></span>
        </li>
      ))}
    </ol>
  );
}

/** Three stages in order, joined by a line. items: [{ title, text }] */
export function Path({ items }) {
  return (
    <ol className="rise-group grid gap-y-9 md:grid-cols-3">
      {items.map((s, i) => (
        <li key={s.title} className="relative pl-18 md:pt-20 md:pr-10 md:pl-0">
          {i < items.length - 1 && <span aria-hidden="true" className="absolute top-12 -bottom-9 left-[23px] w-0.5 bg-line md:top-[23px] md:right-0 md:bottom-auto md:left-12 md:h-0.5 md:w-auto" />}
          <span aria-hidden="true" className="absolute top-0 left-0 grid size-12 place-items-center rounded-xl bg-lamp text-xl font-bold text-ink">{i + 1}</span>
          <h3 className="pt-2 text-2xl leading-tight md:pt-0">{s.title}</h3>
          <p className="mt-2">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function CtaBand({ title = "14-day free trial with all features", text = "We set up your account and show you around. No payment needed to start." }) {
  return (
    <section className={`${panel} on-dark bg-night text-night-text`}>
      <div className={`${wrap} grid items-end gap-x-12 md:grid-cols-[1.3fr_1fr]`}>
        <div className="rise pt-12 pb-6 md:py-24">
          <h2 className="h-section text-white">{title}</h2>
          <p className={`${leadCls} mt-4 max-w-[32em]`}>{text}</p>
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
            <Link className={btn("lamp", "pair")} href="/contact/">Book a free demo</Link>
            <a className={btn("night", "pair")} href={waLink("Hi, I want to know more about Hostel Saathi.")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-5" /> WhatsApp us
            </a>
          </div>
        </div>
        <Facade lit={94} />
      </div>
    </section>
  );
}

export function BedLegend() {
  return (
    <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 sm:gap-x-6 lg:grid-cols-3" aria-label="Bed status colours">
      {BED_STATUSES.map((s) => (
        <li key={s.key} className="flex items-start gap-2.5 sm:items-center sm:gap-3">
          <span className={`grid size-9 sm:size-11 shrink-0 place-items-center rounded-xl text-white ${BED[s.key].dot}`}><Icon name={s.icon} className="size-5" /></span>
          <span className="leading-tight"><strong className="block">{s.label}</strong><span className="text-base">{s.note}</span></span>
        </li>
      ))}
    </ul>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      className="fixed right-3 bottom-3 z-40 grid size-13 sm:right-4 sm:bottom-4 sm:size-15 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_8px_24px_-6px_rgb(9_60_33/.6)] transition duration-200 hover:scale-110 active:scale-95"
      href={waLink("Hi, I want to know more about Hostel Saathi.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon className="size-9" />
    </a>
  );
}
