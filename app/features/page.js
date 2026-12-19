import { pageMeta } from "@/lib/seo";
import { chip, wrap } from "@/lib/styles";
import { CtaBand, FeatureLink, PageHero } from "@/components/ui";
import { BUSINESS_CARDS, FEATURE_GROUPS, FEATURES } from "@/content/features";

export const metadata = pageMeta({
  title: "Features of the hostel & PG management app",
  description:
    "All Hostel Saathi features: bed map, check-in to check-out, automatic bills, payments, WhatsApp dues reminders, expenses, registers, staff salary, food, tiffin and P&L.",
  path: "/features/",
});

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        title="Features"
        lead="Everything Hostel Saathi does, grouped by the job it helps with. Tap one to see how it works, step by step."
        crumbs={[{ label: "Features" }]}
      />
      <nav aria-label="Feature groups" className="sticky top-16 z-30 border-b border-line bg-white/90 backdrop-blur-lg">
        <div data-clip className="overflow-x-auto [scrollbar-width:none]">
          <ul className={`${wrap} flex w-max gap-2 py-3 xl:w-full`}>
            {FEATURE_GROUPS.map((g) => <li key={g.id}><a className={chip} href={`#g-${g.id}`}>{g.name}</a></li>)}
          </ul>
        </div>
      </nav>
      <div className={`${wrap} grid gap-16 py-12 md:gap-24 md:py-20`}>
        {FEATURE_GROUPS.map((g) => {
          const items = g.id === "business" ? BUSINESS_CARDS : FEATURES.filter((f) => f.group === g.id);
          return (
            <section key={g.id} aria-labelledby={`g-${g.id}`} className="grid gap-6 lg:grid-cols-[280px_1fr] lg:gap-12">
              <h2 id={`g-${g.id}`} className="scroll-mt-44 text-3xl leading-tight tracking-tight md:text-4xl lg:sticky lg:top-44 lg:self-start">{g.name}</h2>
              <div className="rise-group grid gap-4 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2">
                {items.map((f) => (
                  <FeatureLink key={f.name} href={f.href || `/features/${f.slug}/`} icon={f.icon} title={f.name}>{f.short}</FeatureLink>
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
