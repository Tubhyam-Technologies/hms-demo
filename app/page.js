import Link from "next/link";
import { Icon } from "@/lib/icons";
import { pageMeta } from "@/lib/seo";
import { CtaBand } from "@/components/ui";
import HeroPhone from "@/components/HeroPhone";
import BedDemo from "@/components/BedDemo";
import OldNew from "@/components/OldNew";
import FeatureExplorer from "@/components/FeatureExplorer";
import ReminderDemo from "@/components/ReminderDemo";
import { featureBySlug, HOME_HIGHLIGHTS } from "@/content/features";

export const metadata = pageMeta({
  title: "Hostel Saathi — Run every hostel from your phone",
  absoluteTitle: true,
  description:
    "Hostel and PG management app: rooms, bed map, students, automatic bills, dues reminders on WhatsApp, expenses, staff, food and profit — in English or Hindi.",
  path: "/",
});

const STEPS = [
  { title: "Add your hostel and rooms", text: "Add many rooms at once, like 101 to 110. The beds are made for you." },
  { title: "Check in students", text: "The rent fills in from the bed. Take the deposit and ID proof in the same form." },
  { title: "Bills, dues and reports run themselves", text: "Make the month's bills in one tap. Dues and profit stay up to date." },
];

const PROMISES = [
  { icon: "smartphone", title: "Works on any phone", text: "Open it in the browser. No app to install." },
  { icon: "languages", title: "हिंदी and English", text: "Each person picks their own language." },
  { icon: "building", title: "Every hostel separate", text: "Own rooms, bills and staff, on one dashboard." },
  { icon: "database", title: "Your data backed up", text: "Encrypted backup every night. Download it all in Excel." },
];

// Home page features that should show a screen other than their first one.
const EXPLORER_SHOT = { payments: "record-payment.png" };

export default function Home() {
  const explorer = HOME_HIGHLIGHTS.map((h) => {
    const f = featureBySlug[h.slug];
    const shot = f.shots.find((s) => s.file === EXPLORER_SHOT[h.slug]) || f.shots[0];
    return { slug: h.slug, name: h.name, icon: f.icon, short: f.short, shot };
  });
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>Run every hostel from your phone</h1>
            <p className="lead">
              Rooms, students, rent, dues, expenses, staff, food and profit — in one simple app, in English or Hindi.
            </p>
            <div className="btn-row">
              <Link className="btn btn-accent btn-lg" href="/contact/">Book a free demo</Link>
              <a className="btn btn-ghost-light btn-lg" href="#try">Try the bed map</a>
            </div>
            <ul className="hero-points">
              <li><Icon name="check" className="icon icon-sm" /> 14-day free trial</li>
              <li><Icon name="check" className="icon icon-sm" /> No app to install</li>
              <li><Icon name="check" className="icon icon-sm" /> Pay only for occupied beds</li>
            </ul>
          </div>
          <HeroPhone />
        </div>
      </section>

      <section className="section" id="try" aria-labelledby="try-h">
        <div className="container">
          <div className="section-head">
            <h2 id="try-h">Try it: tap a bed</h2>
            <p>Check in a student, give notice or finish a repair, and watch the map change. This is a sample hostel, so you can&apos;t break anything.</p>
          </div>
          <BedDemo />
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="problems">
        <div className="container on-grid">
          <div className="section-head">
            <h2 id="problems">Still running on a register?</h2>
            <p>Four questions every hostel owner asks. See how you find the answer today, and how you would find it with Hostel Saathi.</p>
          </div>
          <OldNew />
        </div>
      </section>

      <section className="section" aria-labelledby="features">
        <div className="container">
          <div className="section-head">
            <h2 id="features">Everything a hostel needs</h2>
            <p>Choose a job to see its screen in the app. Tap the screen to make it larger.</p>
          </div>
          <FeatureExplorer items={explorer} />
          <p className="mt-40">
            <Link className="btn btn-outline" href="/features/">See all features <Icon name="arrowRight" className="icon icon-sm" /></Link>
          </p>
        </div>
      </section>

      <section className="section section-brand" aria-labelledby="remind">
        <div className="container rd-grid">
          <div className="section-head">
            <h2 id="remind">Reminders that write themselves</h2>
            <p>The name, amount and date are filled in for each student. The message opens in your own WhatsApp and you tap send, so it is free.</p>
            <Link className="text-link" href="/features/dues-reminders/">See how reminders work <Icon name="arrowRight" className="icon icon-sm" /></Link>
          </div>
          <ReminderDemo />
        </div>
      </section>

      <section className="section" id="how-it-works" aria-labelledby="how">
        <div className="container">
          <div className="section-head">
            <h2 id="how">Start in three steps</h2>
          </div>
          <ol className="path">
            {STEPS.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-24"><Link className="text-link" href="/getting-started/">Read the getting-started guide <Icon name="arrowRight" className="icon icon-sm" /></Link></p>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="made-for">
        <div className="container">
          <div className="section-head">
            <h2 id="made-for">Made for owners and their teams</h2>
          </div>
          <div className="made-for">
            <Link href="/roles/#owner">
              <Icon name="home" />
              <div><strong>One hostel or PG</strong><span>Replace the register and Excel with one app.</span></div>
            </Link>
            <Link href="/roles/#owner">
              <Icon name="building" />
              <div><strong>Many hostels and partners</strong><span>Every hostel separate. Partners get full owner rights.</span></div>
            </Link>
            <Link href="/roles/#manager">
              <Icon name="users" />
              <div><strong>Hostel staff</strong><span>Managers, accountants and caretakers see only what they need.</span></div>
            </Link>
          </div>
          <ul className="promises">
            {PROMISES.map((h) => (
              <li key={h.title}><Icon name={h.icon} /><div><strong>{h.title}</strong><span>{h.text}</span></div></li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
