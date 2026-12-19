import { plain } from "@/lib/md";
import { pageMeta } from "@/lib/seo";
import { wrap } from "@/lib/styles";
import { CtaBand, PageHero } from "@/components/ui";
import GuideSearch from "@/components/GuideSearch";
import { GUIDE_GROUPS, GUIDES } from "@/content/guides";

export const metadata = pageMeta({
  title: "Guides: how to use Hostel Saathi, step by step",
  description:
    "Short step-by-step Hostel Saathi guides: check in a student, generate bills, record payments, send reminders, add expenses, run salaries, close a month and more.",
  path: "/guides/",
});

export default function GuidesPage() {
  const items = GUIDES.map((g) => ({
    slug: g.slug,
    title: g.title,
    purpose: g.purpose,
    group: g.group,
    search: plain([g.title, g.purpose, ...g.steps, g.result, g.mistake, g.roles.join(" ")].join(" ")).toLowerCase(),
  }));
  return (
    <>
      <PageHero
        title="Guides"
        lead="Short “How do I…” guides with the exact buttons to tap. Search, or browse by role."
        crumbs={[{ label: "Guides" }]}
      />
      <div className={`${wrap} py-12 md:py-20`}>
        <GuideSearch items={items} groups={GUIDE_GROUPS} />
      </div>
      <CtaBand title="Can't find what you need?" text="Message us on WhatsApp and we'll walk you through it." />
    </>
  );
}
