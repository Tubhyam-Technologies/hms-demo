import Link from "next/link";
import { Icon } from "@/lib/icons";
import { Md } from "@/lib/md";
import { waLink } from "@/lib/seo";

/** Page heading band with breadcrumbs */
export function PageHero({ title, lead, crumbs = [], children }) {
  return (
    <section className="page-hero">
      <div className="container">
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
    </section>
  );
}

/**
 * Screenshot placeholder: a grey phone or laptop frame with a caption.
 * The image file lives in /public/screenshots/<file>. Replace the PNG with the real screenshot.
 */
export function Screenshot({ file, caption, frame = "phone", priority = false }) {
  const isPhone = frame === "phone";
  return (
    <figure className={`shot shot-${frame}`}>
      <div className="shot-frame">
        <div className="shot-screen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/screenshots/${file}`}
            alt={`Screenshot: ${caption}`}
            width={isPhone ? 360 : 1280}
            height={isPhone ? 780 : 800}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
          />
        </div>
        {!isPhone && <div className="shot-base" aria-hidden="true" />}
      </div>
      <figcaption>Screenshot: {caption}</figcaption>
    </figure>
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
          <Link className="btn btn-accent btn-lg" href="/contact/">Book a demo</Link>
          <a className="btn btn-ghost-light btn-lg" href={waLink("Hi, I want to know more about Hostel Saathi.")} target="_blank" rel="noopener noreferrer">
            <Icon name="message" className="icon icon-sm" /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}

export const BED_STATUSES = [
  { key: "vacant", label: "Vacant", icon: "check", note: "Free to give" },
  { key: "occupied", label: "Occupied", icon: "user", note: "A student is staying" },
  { key: "reserved", label: "Reserved", icon: "calendar", note: "Booked for a future date" },
  { key: "leaving", label: "Leaving soon", icon: "logout", note: "Student has given notice" },
  { key: "maintenance", label: "Under maintenance", icon: "wrench", note: "Being repaired" },
  { key: "blocked", label: "Blocked", icon: "ban", note: "Kept aside, not for use" },
];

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

export function WhatsAppFloat({ number }) {
  return (
    <a
      className="wa-float"
      href={waLink("Hi, I want to know more about Hostel Saathi.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <Icon name="message" />
    </a>
  );
}
