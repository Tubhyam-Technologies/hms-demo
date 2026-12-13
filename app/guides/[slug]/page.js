import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/lib/icons";
import { Md } from "@/lib/md";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui";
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
        <div className="article-meta" aria-label="Who can do this">
          {g.roles.map((r) => <span key={r} className="pill">{r}</span>)}
        </div>
      </PageHero>

      <div className="container narrow section">
        <section className="block" aria-labelledby="steps">
          <h2 id="steps">Steps</h2>
          <StepList steps={g.steps} />
        </section>

        <div className="note note-green">
          <Icon name="checkCircle" />
          <p><span className="note-title">What you'll see</span><Md>{g.result}</Md></p>
        </div>
        <div className="note">
          <Icon name="alert" />
          <p><span className="note-title">Common mistake</span><Md>{g.mistake}</Md></p>
        </div>

        <section className="block mt-40" aria-labelledby="learn">
          <h2 id="learn">Learn more</h2>
          <p className="muted">More guides for {group.name}:</p>
          <ul className="check-list">
            <li>
              <Icon name={feature.icon} />
              <span>Feature: <Link href={`/features/${feature.slug}/`}>{feature.name}</Link></span>
            </li>
            {more.map((m) => (
              <li key={m.slug}><Icon name="book" /><Link href={`/guides/${m.slug}/`}>{m.title}</Link></li>
            ))}
          </ul>
          <p className="mt-24">
            <Link href="/guides/">← All guides</Link>
          </p>
        </section>

        <div className="note note-blue">
          <WhatsAppIcon />
          <p>
            Still stuck? <Link href="/contact/">Contact us</Link> — we reply on WhatsApp.
          </p>
        </div>
      </div>
    </>
  );
}
