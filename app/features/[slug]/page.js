import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/lib/icons";
import { Md } from "@/lib/md";
import { pageMeta } from "@/lib/seo";
import { BedLegend, CtaBand, PageHero, Screenshot } from "@/components/ui";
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
        visual={<Screenshot {...f.shots[0]} showCaption={false} priority />}
      />

      <div className="container section">
        <div className="feature-layout">
          <article>
            <section className="block" aria-labelledby="what">
              <h2 id="what"><Icon name="bulb" /> What it does</h2>
              {f.what.map((p, i) => <p key={i}><Md>{p}</Md></p>)}
              {f.showBedLegend && <BedLegend />}
              {f.slug === "bed-map" && <div className="mt-24"><h3>Try it: tap a bed</h3><BedDemo /></div>}
              {f.slug === "dues-reminders" && <div className="mt-24"><h3>Try it: write a reminder</h3><ReminderDemo /></div>}
            </section>

            <section className="block" aria-labelledby="how">
              <h2 id="how"><Icon name="clipboard" /> How it works</h2>
              {f.how.map((g) => (
                <div key={g.heading} className="how-group">
                  <h3>{g.heading}</h3>
                  <ol className="num-steps">
                    {g.steps.map((s, i) => <li key={i}><Md>{s}</Md></li>)}
                  </ol>
                </div>
              ))}
              {f.example && (
                <div className="note note-blue">
                  <Icon name="calculator" />
                  <p><span className="note-title">{f.example.title}</span><Md>{f.example.text}</Md></p>
                </div>
              )}
            </section>

            <section className="block" aria-labelledby="good">
              <h2 id="good"><Icon name="alert" /> Good to know</h2>
              <ul className="check-list">
                {f.good.map((g, i) => (
                  <li key={i}><Icon name="check" /><span><Md>{g}</Md></span></li>
                ))}
              </ul>
            </section>

            {f.shots.length > 1 && (
              <section className="block" aria-labelledby="screens">
                <h2 id="screens"><Icon name="smartphone" /> More screens</h2>
                <div className="shots">
                  {f.shots.slice(1).map((s) => <Screenshot key={s.file} {...s} />)}
                </div>
              </section>
            )}

            <section className="block" aria-labelledby="who">
              <h2 id="who"><Icon name="users" /> Who can use it</h2>
              <ul className="role-list">
                {f.roles.map((r) => (
                  <li key={r.role}><strong>{r.role}</strong><span><Md>{r.can}</Md></span></li>
                ))}
              </ul>
              <p className="muted mt-24">
                These are the default rights. The owner can change them in <strong>Roles & permissions</strong>.{" "}
                <Link href="/roles/">See all roles</Link>.
              </p>
            </section>
          </article>

          <aside className="feature-aside" aria-label="Related">
            {f.guides?.length > 0 && (
              <div className="aside-box">
                <h2>Step-by-step guides</h2>
                <ul>
                  {f.guides.map((g) => (
                    <li key={g}>
                      <Link href={`/guides/${g}/`}><Icon name="book" className="icon icon-sm" /> {guideBySlug[g].title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="aside-box">
              <h2>Related features</h2>
              <ul>
                {f.related.map((r) => (
                  <li key={r}>
                    <Link href={`/features/${r}/`}><Icon name={featureBySlug[r].icon} className="icon icon-sm" /> {featureBySlug[r].name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
