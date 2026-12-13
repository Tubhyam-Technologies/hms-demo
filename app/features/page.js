import { pageMeta } from "@/lib/seo";
import { Card, CtaBand, PageHero } from "@/components/ui";
import { BUSINESS_CARDS, FEATURE_GROUPS, FEATURES } from "@/content/features";

export const metadata = pageMeta({
  title: "Features",
  description:
    "All Hostel Saathi features: bed map, check-in to check-out, automatic bills, payments, WhatsApp dues reminders, expenses, registers, staff salary, food, tiffin and P&L.",
  path: "/features/",
});

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        title="Features"
        lead="Everything Hostel Saathi does, grouped by the job it helps with. Tap a card to see how it works, step by step."
        crumbs={[{ label: "Features" }]}
      />
      <nav className="jump" aria-label="Feature groups">
        <ul className="container">
          {FEATURE_GROUPS.map((g) => <li key={g.id}><a href={`#g-${g.id}`}>{g.name}</a></li>)}
        </ul>
      </nav>
      <div className="container section">
        {FEATURE_GROUPS.map((g) => {
          const items = g.id === "business" ? BUSINESS_CARDS : FEATURES.filter((f) => f.group === g.id);
          return (
            <section key={g.id} className="block" aria-labelledby={`g-${g.id}`}>
              <h2 id={`g-${g.id}`}>{g.name}</h2>
              <div className="grid grid-3">
                {items.map((f) => (
                  <Card key={f.name} href={f.href || `/features/${f.slug}/`} icon={f.icon} title={f.name} cta="Learn more">
                    {f.short}
                  </Card>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <CtaBand />
    </>
  );
}
