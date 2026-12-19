import { Icon } from "@/lib/icons";
import { Md, plain } from "@/lib/md";
import { pageMeta } from "@/lib/seo";
import { wrap } from "@/lib/styles";
import { CtaBand, PageHero } from "@/components/ui";
import { FAQ } from "@/content/faq";

export const metadata = pageMeta({
  title: "FAQ: hostel & PG app questions answered",
  description:
    "Answers to common questions about Hostel Saathi: phones, Hindi, many hostels, staff logins, student payments, WhatsApp reminders, bills, pricing, data and safety.",
  path: "/faq/",
});

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
  };
  return (
    <>
      <PageHero title="Frequently asked questions" lead="Quick answers. Tap a question to open it." crumbs={[{ label: "FAQ" }]} />
      <div className={`${wrap} py-10 md:py-20`}>
        <div className="max-w-[860px] border-t border-line">
          {FAQ.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-5 text-xl leading-snug font-semibold text-ink transition-colors hover:text-brand md:text-2xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mist text-brand transition duration-300 group-open:rotate-180 group-open:bg-brand group-open:text-white"><Icon name="chevronDown" className="size-5" /></span>
              </summary>
              <p className="max-w-[42em] pb-7 text-lg"><Md>{f.a}</Md></p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CtaBand title="Still have a question?" text="Book a free demo, or message us on WhatsApp." />
    </>
  );
}
