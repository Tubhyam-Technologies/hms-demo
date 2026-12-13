import Link from "next/link";
import site from "@/site.config";
import { Icon } from "@/lib/icons";
import { waLink } from "@/lib/seo";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>
            Hostel and PG management in one simple app — rooms, students, rent, dues, expenses, staff, food and
            profit. A product of {site.companyName}.
          </p>
        </div>
        <div>
          <h2 className="footer-h">Product</h2>
          <ul className="footer-links">
            <li><Link href="/features/">Features</Link></li>
            <li><Link href="/roles/">Who it&apos;s for</Link></li>
            <li><Link href="/pricing/">Pricing</Link></li>
            <li><Link href="/security/">Security &amp; privacy</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-h">Help</h2>
          <ul className="footer-links">
            <li><Link href="/getting-started/">Getting started</Link></li>
            <li><Link href="/guides/">Guides</Link></li>
            <li><Link href="/faq/">FAQ</Link></li>
            <li><Link href="/contact/">Book a demo</Link></li>
            <li><a href={site.appUrl}>Sign in</a></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-h">Contact</h2>
          <ul className="footer-contact">
            <li>
              <Icon name="phone" className="icon icon-sm" />
              <span>Phone: <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></span>
            </li>
            <li>
              <WhatsAppIcon className="icon icon-sm" />
              <span>WhatsApp: <a href={waLink()} target="_blank" rel="noopener noreferrer">{site.phoneDisplay}</a></span>
            </li>
            <li>
              <Icon name="mail" className="icon icon-sm" />
              <span>Email: <a href={`mailto:${site.email}`}>{site.email}</a></span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {year} {site.companyName}. All rights reserved.</p>
        <a href={site.companySite}>
          <Icon name="arrowLeft" className="icon icon-sm" /> Back to {site.companyName}
        </a>
      </div>
    </footer>
  );
}
