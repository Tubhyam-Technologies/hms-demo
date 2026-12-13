import { Icon } from "@/lib/icons";
import { Md, plain } from "@/lib/md";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero } from "@/components/ui";
import { FAQ } from "@/content/faq";

export const metadata = pageMeta({
  title: "FAQ — common questions",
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
      <div className="container narrow section">
        <div className="faq-list">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>
                <span>{f.q}</span>
                <Icon name="chevronDown" />
              </summary>
              <div><p><Md>{f.a}</Md></p></div>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CtaBand title="Still have a question?" text="Book a free demo, or message us on WhatsApp." />
    </>
  );
}
