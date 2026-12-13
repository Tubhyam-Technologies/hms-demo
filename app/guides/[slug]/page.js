import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/lib/icons";
import { Md } from "@/lib/md";
import { pageMeta } from "@/lib/seo";
import { arrow, arrowLink, wrap } from "@/lib/styles";
import { Note, PageHero } from "@/components/ui";
import StepList from "@/components/StepList";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { GUIDE_GROUPS, GUIDES, guideBySlug } from "@/content/guides";
import { featureBySlug } from "@/content/features";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const g = guideBySlug[slug];
  if (!g) return {};
  return pageMeta({
    title: `How to ${g.title.charAt(0).toLowerCase()}${g.title.slice(1)}`,
    description: `${g.purpose} Step-by-step guide with the exact buttons to tap in Hostel Saathi.`,
    path: `/guides/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const g = guideBySlug[slug];
  if (!g) notFound();
  const group = GUIDE_GROUPS.find((x) => x.id === g.group);
  const feature = featureBySlug[g.feature];
  const more = GUIDES.filter((x) => x.group === g.group && x.slug !== g.slug).slice(0, 4);

  return (
    <>
      <PageHero title={g.title} lead={g.purpose} crumbs={[{ label: "Guides", href: "/guides/" }, { label: g.title }]}>
        <p className="mt-6 flex flex-wrap items-center gap-2">
          <span>Who can do this:</span>
          {g.roles.map((r) => <span key={r} className="rounded-lg bg-brand-soft px-3 py-1 font-semibold text-brand-deep">{r}</span>)}
        </p>
      </PageHero>

      <div className={`${wrap} grid gap-14 py-12 md:py-20 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20`}>
        <div className="min-w-0">
          <section aria-labelledby="steps">
            <h2 id="steps" className="h-section mb-2">Steps</h2>
            <StepList steps={g.steps} />
          </section>
          <Note tone="green" icon="checkCircle" title="What you'll see" className="mt-10"><Md>{g.result}</Md></Note>
          <Note tone="warn" icon="alert" title="Common mistake" className="mt-3"><Md>{g.mistake}</Md></Note>
        </div>

        <section aria-labelledby="learn" className="self-start lg:sticky lg:top-28">
          <h2 id="learn" className="text-2xl">Learn more</h2>
          <p className="mt-1 mb-3">More guides for {group.name}:</p>
          <ul>
            {[{ href: `/features/${feature.slug}/`, icon: feature.icon, label: feature.name }, ...more.map((m) => ({ href: `/guides/${m.slug}/`, icon: "book", label: m.title }))].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex min-h-12 items-center gap-3 border-b border-line py-2 leading-snug font-medium text-ink transition-all duration-300 ease-out-soft hover:pl-2 hover:text-brand">
                  <Icon name={l.icon} className="size-5 shrink-0 text-brand" /> {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/guides/" className={`${arrowLink} mt-4`}>All guides <Icon name="arrowRight" className={arrow} /></Link>
          <Note icon={<WhatsAppIcon className="mt-0.5 size-6 shrink-0 text-wa" />} title="Still stuck?" className="mt-6">
            <Link className="link" href="/contact/">Contact us</Link>. We reply on WhatsApp.
          </Note>
        </section>
      </div>
    </>
  );
}
