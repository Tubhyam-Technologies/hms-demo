import site from "@/site.config";
import { Icon } from "@/lib/icons";
import { pageMeta, waLink } from "@/lib/seo";
import { arrow, wrap } from "@/lib/styles";
import { PageHero, Path, SectionHead } from "@/components/ui";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import CopyButton from "@/components/CopyButton";

export const metadata = pageMeta({
  title: "Book a free demo: call, WhatsApp or email",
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
  const big = "text-lg font-semibold min-[400px]:text-2xl tracking-tight text-ink underline decoration-brand/30 decoration-2 underline-offset-4 transition hover:text-brand hover:decoration-brand [overflow-wrap:anywhere] md:text-[1.7rem]";
  return (
    <>
      <PageHero
        title="Book a free demo"
        lead="Message, call or email us, whichever is easiest for you."
        crumbs={[{ label: "Book a demo" }]}
      />
      <div className={`${wrap} grid gap-12 py-12 md:py-20 lg:grid-cols-[1.35fr_1fr] lg:gap-20`}>
        <section className="rounded-card border border-green-200 bg-[#e9fbee] p-6 text-[#1c4a2d] md:p-12" aria-labelledby="wa-h">
          <WhatsAppIcon className="size-16 text-[#1faf54]" />
          <h2 id="wa-h" className="h-section mt-5">Chat on WhatsApp</h2>
          <p className="mt-3 mb-7 max-w-[30em] text-lg">Choose what you want to ask. WhatsApp opens with the message ready, and you tap send.</p>
          <ul className="grid gap-2.5">
            {ASK.map((a) => (
              <li key={a.label}>
                <a className="group/btn flex min-h-16 items-center justify-between gap-3 rounded-2xl bg-white px-5 py-3 text-xl font-semibold text-ink transition duration-300 ease-out-soft hover:bg-wa hover:text-white active:scale-[.98]" href={waLink(a.text)} target="_blank" rel="noopener noreferrer">
                  {a.label} <Icon name="arrowRight" className={arrow} />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid content-center gap-9 md:gap-12">
          <section aria-labelledby="call-h">
            <Icon name="phone" className="size-8 text-brand" />
            <h2 id="call-h" className="mt-3 mb-1 text-lg font-medium text-body">Call us</h2>
            <div className="flex flex-wrap items-center justify-between gap-3 sm:block"><p className="min-w-0 sm:mb-4"><a className={big} href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></p>
            <CopyButton value={site.phoneTel} what="phone number" /></div>
          </section>
          <section aria-labelledby="mail-h">
            <Icon name="mail" className="size-8 text-brand" />
            <h2 id="mail-h" className="mt-3 mb-1 text-lg font-medium text-body">Email us</h2>
            <div className="flex flex-wrap items-center justify-between gap-3 sm:block"><p className="min-w-0 sm:mb-4"><a className={big} href={`mailto:${site.email}?subject=${encodeURIComponent("Hostel Saathi demo")}`}>{site.email}</a></p>
            <CopyButton value={site.email} what="email address" /></div>
          </section>
        </div>
      </div>

      <section className={`${wrap} pt-6 pb-10 md:pb-20`} aria-labelledby="next">
        <SectionHead id="next" title="What happens next" />
        <Path items={NEXT} />
      </section>
    </>
  );
}
