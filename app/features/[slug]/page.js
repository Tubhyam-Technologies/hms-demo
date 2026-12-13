import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/lib/icons";
import { Md } from "@/lib/md";
import { pageMeta } from "@/lib/seo";
import { lead, wrap } from "@/lib/styles";
import { BedLegend, CheckList, CtaBand, Note, NumSteps, PageHero, Screenshot } from "@/components/ui";
import BedDemo from "@/components/BedDemo";
import ReminderDemo from "@/components/ReminderDemo";
import { FEATURES, featureBySlug } from "@/content/features";
import { guideBySlug } from "@/content/guides";

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const f = featureBySlug[slug];
  if (!f) return {};
  return pageMeta({ title: f.title, description: f.description, path: `/features/${f.slug}/` });
}

export default async function FeaturePage({ params }) {
  const { slug } = await params;
  const f = featureBySlug[slug];
  if (!f) notFound();

  return (
    <>
      <PageHero
        title={f.name}
        lead={f.short}
        crumbs={[{ label: "Features", href: "/features/" }, { label: f.name }]}
        visual={<Screenshot {...f.shots[0]} showCaption={false} priority small />}
      />

      <div className={`${wrap} grid gap-14 py-14 md:py-24 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20`}>
        <article className="grid min-w-0 gap-16 md:gap-24">
          <section aria-labelledby="what">
            <h2 id="what" className="h-section mb-5">What it does</h2>
            <div className={`${lead} grid max-w-[38em] gap-4`}>{f.what.map((p, i) => <p key={i}><Md>{p}</Md></p>)}</div>
            {f.showBedLegend && <BedLegend />}
            {f.slug === "bed-map" && <div className="rise mt-12"><h3 className="mb-4 text-3xl tracking-tight">Try it: tap a bed</h3><BedDemo /></div>}
            {f.slug === "dues-reminders" && <div className="rise mt-12"><h3 className="mb-4 text-3xl tracking-tight">Try it: write a reminder</h3><div className="rounded-panel bg-brand p-3 md:p-5"><ReminderDemo /></div></div>}
          </section>

          <section aria-labelledby="how">
            <h2 id="how" className="h-section mb-8">How it works</h2>
            <div className="grid gap-10">
              {f.how.map((g) => (
                <div key={g.heading} className="rise">
                  <h3 className="mb-4 text-2xl leading-tight">{g.heading}</h3>
                  <NumSteps steps={g.steps} />
                </div>
              ))}
            </div>
            {f.example && <Note icon="calculator" title={f.example.title} className="mt-8"><Md>{f.example.text}</Md></Note>}
          </section>

          <section aria-labelledby="good" className="rise rounded-panel bg-mist p-6 md:p-10">
            <h2 id="good" className="mb-6 text-3xl leading-tight tracking-tight">Good to know</h2>
            <CheckList items={f.good} />
          </section>

          {f.shots.length > 1 && (
            <section aria-labelledby="screens">
              <h2 id="screens" className="h-section mb-8">More screens</h2>
              <div className="flex flex-wrap items-start justify-center gap-x-4 gap-y-9 rounded-panel bg-brand-soft px-4 py-7 sm:gap-x-12 sm:gap-y-14 sm:py-12 md:px-10 max-sm:[&>.shot-phone]:w-[calc(50%-.5rem)]">
                {f.shots.slice(1).map((s) => <Screenshot key={s.file} {...s} />)}
              </div>
            </section>
          )}

          <section aria-labelledby="who">
            <h2 id="who" className="h-section mb-6">Who can use it</h2>
            <dl className="border-t border-line">
              {f.roles.map((r) => (
                <div key={r.role} className="grid gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[200px_1fr]">
                  <dt className="font-semibold text-ink">{r.role}</dt><dd><Md>{r.can}</Md></dd>
                </div>
              ))}
            </dl>
            <p className="mt-6">
              These are the default rights. The owner can change them in <strong>Roles & permissions</strong>.{" "}
              <Link className="link" href="/roles/">See all roles</Link>.
            </p>
          </section>
        </article>

        <aside className="grid content-start gap-10 self-start lg:sticky lg:top-28" aria-label="Related">
          {f.guides?.length > 0 && (
            <Related title="Step-by-step guides" links={f.guides.map((g) => ({ href: `/guides/${g}/`, icon: "book", label: guideBySlug[g].title }))} />
          )}
          <Related title="Related features" links={f.related.map((r) => ({ href: `/features/${r}/`, icon: featureBySlug[r].icon, label: featureBySlug[r].name }))} />
        </aside>
      </div>
      <CtaBand />
    </>
  );
}

function Related({ title, links }) {
  return (
    <div>
      <h2 className="mb-2 text-xl">{title}</h2>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="flex min-h-12 items-center gap-3 border-b border-line py-2 leading-snug font-medium text-ink transition-all duration-300 ease-out-soft hover:pl-2 hover:text-brand">
              <Icon name={l.icon} className="size-5 shrink-0 text-brand" /> {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
