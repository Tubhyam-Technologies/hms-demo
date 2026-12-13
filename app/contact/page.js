import site from "@/site.config";
import { Icon } from "@/lib/icons";
import { pageMeta, waLink } from "@/lib/seo";
import { PageHero } from "@/components/ui";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import CopyButton from "@/components/CopyButton";

export const metadata = pageMeta({
  title: "Book a free demo — contact us",
  description:
    "Book a free Hostel Saathi demo on WhatsApp, phone or email. We show you the app, set up your account and start your 14-day free trial.",
  path: "/contact/",
});

const ASK = [
  { label: "I want a free demo", text: "Hi, I want a free demo of Hostel Saathi." },
  { label: "What is the price?", text: "Hi, please share the price of Hostel Saathi. My hostel has ___ beds." },
  { label: "I need help with the app", text: "Hi, I use Hostel Saathi and need help with: " },
];

const NEXT = [
  { title: "We get in touch", text: "We reply on WhatsApp or call you to understand your hostel." },
  { title: "You see a free demo", text: "We show you the app on a call or in person, using your kind of hostel." },
  { title: "Your free trial starts", text: "We create your account. You get 14 days with every feature." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Book a free demo"
        lead="Message, call or email us, whichever is easiest for you."
        crumbs={[{ label: "Book a demo" }]}
      />
      <div className="container section">
        <div className="contact-grid">
          <section className="wa-card" aria-labelledby="wa-h">
            <WhatsAppIcon className="wa-card-logo" />
            <h2 id="wa-h">Chat on WhatsApp</h2>
            <p>Choose what you want to ask. WhatsApp opens with the message ready, and you tap send.</p>
            <ul>
              {ASK.map((a) => (
                <li key={a.label}>
                  <a href={waLink(a.text)} target="_blank" rel="noopener noreferrer">{a.label} <Icon name="arrowRight" className="icon icon-sm" /></a>
                </li>
              ))}
            </ul>
            <p className="wa-card-num">WhatsApp: <a href={waLink()} target="_blank" rel="noopener noreferrer">{site.phoneDisplay}</a></p>
          </section>

          <div className="contact-side">
            <section aria-labelledby="call-h">
              <h2 id="call-h"><Icon name="phone" /> Call us</h2>
              <p><a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></p>
              <CopyButton value={site.phoneTel} what="phone number" />
            </section>
            <section aria-labelledby="mail-h">
              <h2 id="mail-h"><Icon name="mail" /> Email us</h2>
              <p><a href={`mailto:${site.email}?subject=${encodeURIComponent("Hostel Saathi demo")}`}>{site.email}</a></p>
              <CopyButton value={site.email} what="email address" />
            </section>
          </div>
        </div>

        <section className="mt-64" aria-labelledby="next">
          <h2 id="next">What happens next</h2>
          <ol className="path">
            {NEXT.map((n) => (
              <li key={n.title}><h3>{n.title}</h3><p>{n.text}</p></li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
