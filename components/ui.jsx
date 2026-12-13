import Link from "next/link";
import { Icon } from "@/lib/icons";
import { Md } from "@/lib/md";
import { waLink } from "@/lib/seo";
import { BED_STATUSES } from "@/content/bedStatuses";
import { WhatsAppIcon } from "./WhatsAppIcon";

export { Screenshot } from "./Screenshot";

/** Page heading band with breadcrumbs */
export function PageHero({ title, lead, crumbs = [], visual, children }) {
  return (
    <section className="page-hero">
      <div className={`container${visual ? " page-hero-split" : ""}`}>
        <div>
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="crumbs">
            <ol>
              <li><Link href="/">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
              ))}
            </ol>
          </nav>
        )}
        <h1>{title}</h1>
        {lead && <p className="lead"><Md>{lead}</Md></p>}
        {children}
        </div>
        {visual}
      </div>
    </section>
  );
}

export function Card({ href, icon, title, children, cta }) {
  const inner = (
    <>
      {icon && <span className="card-icon"><Icon name={icon} /></span>}
      <h3 className="card-title">{title}</h3>
      {children && <p className="card-text">{typeof children === "string" ? <Md>{children}</Md> : children}</p>}
      {cta && (
        <span className="card-cta">
          {cta} <Icon name="arrowRight" className="icon icon-sm" />
        </span>
      )}
    </>
  );
  return href ? (
    <Link href={href} className="card card-link">{inner}</Link>
  ) : (
    <div className="card">{inner}</div>
  );
}

export function CtaBand({ title = "14-day free trial with all features", text = "We set up your account and show you around. No payment needed to start." }) {
  return (
    <section className="cta-band">
      <div className="container cta-in">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <Link className="btn btn-primary btn-lg" href="/contact/">Book a free demo</Link>
          <a className="btn btn-wa btn-lg" href={waLink("Hi, I want to know more about Hostel Saathi.")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="icon icon-sm" /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}


export function BedLegend() {
  return (
    <ul className="bed-legend" aria-label="Bed status colours">
      {BED_STATUSES.map((s) => (
        <li key={s.key} className={`bed bed-${s.key}`}>
          <span className="bed-swatch"><Icon name={s.icon} className="icon icon-sm" /></span>
          <span>
            <strong>{s.label}</strong>
            <small>{s.note}</small>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={waLink("Hi, I want to know more about Hostel Saathi.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}
