import site from "@/site.config";
import { Icon } from "@/lib/icons";
import { pageMeta, waLink } from "@/lib/seo";
import { PageHero } from "@/components/ui";
import ContactForm from "@/components/ContactForm";

export const metadata = pageMeta({
  title: "Book a free demo — contact us",
  description:
    "Book a free Hostel Saathi demo. Tell us about your hostel and we'll call you back, set up your account and start your 14-day free trial.",
  path: "/contact/",
});

const NEXT = [
  { title: "We get in touch", text: "We reply on WhatsApp or call you to understand your hostel." },
  { title: "Free demo", text: "We show you the app on a call or in person, using your kind of hostel." },
  { title: "Your free trial", text: "We create your account. You get 14 days with every feature." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Book a free demo"
        lead="Tell us a little about your hostel. We'll show you how Hostel Saathi works for you."
        crumbs={[{ label: "Book a demo" }]}
      />
      <div className="container section">
        <div className="contact-grid">
          <section className="card" aria-labelledby="form-h">
            <h2 id="form-h">Your details</h2>
            <ContactForm whatsappNumber={site.whatsappNumber} />
          </section>

          <div>
            <section className="card" aria-labelledby="reach">
              <h2 id="reach">Or reach us directly</h2>
              <ul className="contact-lines">
                <li>
                  <span className="card-icon"><Icon name="phone" /></span>
                  <span>Phone<br /><a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></span>
                </li>
                <li>
                  <span className="card-icon"><Icon name="message" /></span>
                  <span>WhatsApp<br /><a href={waLink("Hi, I want a demo of Hostel Saathi.")} target="_blank" rel="noopener noreferrer">{site.phoneDisplay}</a></span>
                </li>
                <li>
                  <span className="card-icon"><Icon name="mail" /></span>
                  <span>Email<br /><a href={`mailto:${site.email}?subject=${encodeURIComponent("Hostel Saathi demo")}`}>{site.email}</a></span>
                </li>
              </ul>
            </section>

            <section className="mt-40" aria-labelledby="next">
              <h2 id="next">What happens next</h2>
              <ol className="num-steps">
                {NEXT.map((n) => (
                  <li key={n.title}><strong>{n.title}.</strong> {n.text}</li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
