import Link from "next/link";
import { Icon } from "@/lib/icons";
import { pageMeta } from "@/lib/seo";
import { Card, CtaBand, Screenshot } from "@/components/ui";
import { featureBySlug, HOME_HIGHLIGHTS } from "@/content/features";

export const metadata = pageMeta({
  title: "Hostel Saathi — Run every hostel from your phone",
  absoluteTitle: true,
  description:
    "Hostel and PG management app: rooms, bed map, students, automatic bills, dues reminders on WhatsApp, expenses, staff, food and profit — in English or Hindi.",
  path: "/",
});

const PROBLEMS = [
  { icon: "book", title: "Rent registers and Excel sheets", text: "Notebooks get lost and sheets go out of date. Nobody knows which bed is really free." },
  { icon: "message", title: "Chasing dues on WhatsApp by hand", text: "Typing the same message to 80 students every month, and still forgetting who paid." },
  { icon: "receipt", title: "Expenses with no bills or approvals", text: "Cash goes out, slips go missing, and you find out at month end." },
  { icon: "trending", title: "Not knowing the real profit", text: "Rent comes in, money goes out — but how much does each hostel actually make?" },
];

const STEPS = [
  { title: "Add your hostel and rooms", text: "Add many rooms at once (101 to 110). Beds are created for you." },
  { title: "Check in students", text: "Rent fills in from the bed. Take deposit and ID proof in the same form." },
  { title: "Bills, dues and reports run themselves", text: "Bills are made in one tap, dues are tracked, and the P&L stays up to date." },
];

const HIGHLIGHTS = [
  { icon: "smartphone", title: "Works on any phone", text: "Open it in the browser. No app to install." },
  { icon: "languages", title: "Hindi & English", text: "Each person picks their own language." },
  { icon: "building", title: "Every hostel separate", text: "Own rooms, bills, staff and settings — one dashboard." },
  { icon: "database", title: "Your data backed up", text: "Nightly encrypted backups. Download everything in Excel." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Hostel & PG management app</span>
            <h1>Run every hostel from your phone</h1>
            <p className="lead">
              Rooms, students, rent, dues, expenses, staff, food and profit — in one simple app, in English or Hindi.
            </p>
            <div className="btn-row">
              <Link className="btn btn-accent btn-lg" href="/contact/">Book a free demo</Link>
              <Link className="btn btn-outline btn-lg" href="#how-it-works">See how it works</Link>
            </div>
            <ul className="hero-points">
              <li><Icon name="checkCircle" className="icon icon-sm" /> 14-day free trial</li>
              <li><Icon name="checkCircle" className="icon icon-sm" /> No app install</li>
              <li><Icon name="checkCircle" className="icon icon-sm" /> Pay only for occupied beds</li>
            </ul>
          </div>
          <div className="hero-visual">
            <Screenshot file="dashboard-phone.png" caption="Dashboard on a phone" frame="phone" priority />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="problems">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Problems it solves</span>
            <h2 id="problems">Sound familiar?</h2>
          </div>
          <div className="grid grid-4">
            {PROBLEMS.map((p) => (
              <div key={p.title} className="card problem-card">
                <span className="card-icon"><Icon name={p.icon} /></span>
                <h3 className="card-title">{p.title}</h3>
                <p className="card-text">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="features">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Features</span>
            <h2 id="features">Everything a hostel needs, in one place</h2>
            <p>Tap any feature to see exactly how it works, step by step.</p>
          </div>
          <div className="grid grid-4">
            {HOME_HIGHLIGHTS.map((h) => {
              const f = featureBySlug[h.slug];
              return (
                <Card key={h.slug} href={`/features/${f.slug}/`} icon={f.icon} title={h.name} cta="How it works">
                  {f.short}
                </Card>
              );
            })}
          </div>
          <p className="center mt-40">
            <Link className="btn btn-outline" href="/features/">See all features <Icon name="arrowRight" className="icon icon-sm" /></Link>
          </p>
        </div>
      </section>

      <section className="section" id="how-it-works" aria-labelledby="how">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2 id="how">Ready in 3 steps</h2>
          </div>
          <ol className="steps-3">
            {STEPS.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p className="card-text">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-24"><Link href="/getting-started/">Read the full getting-started guide →</Link></p>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="made-for">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Made for</span>
            <h2 id="made-for">Owners, partners and their teams</h2>
          </div>
          <div className="made-for">
            <Link href="/roles/#owner">
              <Icon name="home" />
              <div><strong>Single hostel / PG owners</strong><span>Replace the register and Excel with one app.</span></div>
            </Link>
            <Link href="/roles/#owner">
              <Icon name="building" />
              <div><strong>Many hostels & partners</strong><span>Every hostel separate. Partners get full owner rights.</span></div>
            </Link>
            <Link href="/roles/#manager">
              <Icon name="users" />
              <div><strong>Hostel staff</strong><span>Managers, accountants and caretakers see only what they need.</span></div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="highlights">
        <div className="container">
          <div className="section-head">
            <h2 id="highlights">Simple, safe and yours</h2>
          </div>
          <div className="grid grid-4">
            {HIGHLIGHTS.map((h) => (
              <Card key={h.title} icon={h.icon} title={h.title}>{h.text}</Card>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
