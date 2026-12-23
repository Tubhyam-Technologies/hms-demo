import Link from "next/link";
import site from "@/site.config";
import { Icon } from "@/lib/icons";
import { waLink } from "@/lib/seo";
import { btn, wrap } from "@/lib/styles";
import { Logo, TubhyamMark } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

const COLS = [
  { title: "Product", links: [["/features/", "Features"], ["/roles/", "Who it's for"], ["/pricing/", "Pricing"], ["/security/", "Security & privacy"]] },
  { title: "Help", links: [["/getting-started/", "Getting started"], ["/guides/", "Guides"], ["/faq/", "FAQ"], ["/contact/", "Book a demo"]] },
];
const item = "inline-flex min-h-11 items-center gap-3 text-[#cfcabb] transition-colors hover:text-accent";

export default function Footer() {
  return (
    <footer className="on-dark bg-dark pt-14 pb-24 text-[#a8a293] md:pt-20 md:pb-10">
      <div className={`${wrap} grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr]`}>
        <div className="col-span-2 max-w-sm lg:col-span-1">
          <Logo light />
          <p className="mt-4 text-[.95rem]">
            Hostel and PG management in one simple app: rooms, students, rent, dues, expenses, staff, food and profit.
          </p>
          {site.companySite ? (
            <a className="group mt-5 inline-flex min-h-11 items-center gap-3 text-[#cfcabb] transition-colors hover:text-accent" href={site.companySite}>
              <TubhyamMark className="size-9 shrink-0 text-[#f4f1ea]" />
              <span className="text-sm leading-tight">A product of<br /><span className="font-display text-base font-bold text-[#f4f1ea] group-hover:text-accent">{site.companyName}</span></span>
            </a>
          ) : (
            <p className="mt-4 text-[.95rem]">A product of {site.companyName}.</p>
          )}
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <h2 className="mb-2 text-sm font-semibold tracking-wide text-white">{c.title}</h2>
            <ul>{c.links.map(([href, label]) => <li key={href}><Link className={item} href={href}>{label}</Link></li>)}</ul>
          </div>
        ))}
        <div className="col-span-2 lg:col-span-1">
          <h2 className="mb-2 text-sm font-semibold tracking-wide text-white">Get in touch</h2>
          <p className="mb-4 text-[.95rem]">WhatsApp, call or email us, in Hindi or English.</p>
          <div className="flex flex-wrap gap-2.5">
            <a className={btn("white", "sm")} href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-4.5" /> WhatsApp us</a>
            <a className={btn("glass", "sm")} href={`tel:${site.phoneTel}`}><Icon name="phone" className="size-4.5" /> Call us</a>
            <a className={btn("glass", "sm")} href={`mailto:${site.email}`}><Icon name="mail" className="size-4.5" /> Email us</a>
          </div>
        </div>
      </div>
      <div className={`${wrap} mt-12`}>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t border-white/10 pt-6 text-sm md:pr-24">
          <p>© {new Date().getFullYear()} {site.companyName}. All rights reserved.</p>
          {site.companySite && <a className={item} href={site.companySite}><Icon name="arrowLeft" className="size-4.5" /> Back to {site.companyName}</a>}
        </div>
      </div>
    </footer>
  );
}
