import Link from "next/link";
import { Icon } from "@/lib/icons";
import { pageMeta } from "@/lib/seo";
import { arrow, arrowLink, btn, lead, panel, section, wrap } from "@/lib/styles";
import { CtaBand, Path, SectionHead } from "@/components/ui";
import HeroBuilding from "@/components/HeroBuilding";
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

const MADE_FOR = [
  { href: "/roles/#owner", title: "One hostel or PG", text: "Replace the register and Excel with one app." },
  { href: "/roles/#owner", title: "Many hostels and partners", text: "Every hostel separate. Partners get full owner rights." },
  { href: "/roles/#manager", title: "Hostel staff", text: "Managers, accountants and caretakers see only what they need." },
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
      {/* Phones: text on top, then a large app screen standing in front of the building.
          Tablets and up: text and app screen side by side. */}
      <section className={`${panel} on-dark bg-night text-night-text`}>
        <div className={`${wrap} relative grid sm:grid-cols-[minmax(0,1fr)_15rem] sm:grid-rows-[auto_auto_1fr_auto] sm:gap-x-10 lg:grid-cols-[1.35fr_1fr]`}>
          <h1 className="h-display pt-6 text-white sm:col-span-2 sm:pt-9 md:pt-18 lg:col-span-1 lg:col-start-1 lg:row-start-1">Run every hostel from your phone</h1>
          <p className="max-w-[32em] pt-3.5 text-lg leading-snug sm:col-start-1 sm:row-start-2 sm:pt-6 sm:leading-normal md:text-xl">
            Rooms, students, rent, dues, expenses, staff, food and profit. One simple app, in English or Hindi.
          </p>
          <div className="pt-5 pb-6 sm:col-start-1 sm:row-start-3 sm:pt-8 sm:pb-8 lg:pb-10">
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
              <Link className={btn("lamp", "pair")} href="/contact/">Book a free demo</Link>
              <a className={btn("night", "pair")} href="#try">Try the bed map</a>
            </div>
            <p className="mt-3 text-base sm:mt-5 sm:text-[1.0938rem]">14-day free trial. No app to install.</p>
          </div>
          <div className="pointer-events-none z-10 max-sm:absolute max-sm:inset-0 max-sm:col-start-1 max-sm:row-start-4 max-sm:overflow-hidden sm:relative sm:col-start-2 sm:row-span-2 sm:row-start-2 sm:-mb-20 sm:self-end sm:pt-6 lg:row-span-4 lg:row-start-1 lg:mb-0 lg:pb-24 [&_button]:pointer-events-auto">
            <HeroPhone />
          </div>
          <div className="max-sm:row-start-4 max-sm:pt-5 sm:col-span-2 sm:col-start-1 sm:row-start-4">
            <HeroBuilding />
          </div>
        </div>
      </section>

      <section className={`${wrap} ${section}`} id="try" aria-labelledby="try-h">
        <SectionHead id="try-h" title="Try it: tap a bed">
          Check in a student, give notice or finish a repair, and watch the map change. This is a sample hostel, so you
          can&apos;t break anything.
        </SectionHead>
        <div className="rise"><BedDemo wide /></div>
      </section>

      <section className={`${panel} bg-brand-soft`} aria-labelledby="problems">
        <div className={`${wrap} ${section} grid gap-x-16 lg:grid-cols-[1fr_1.35fr]`}>
          <SectionHead id="problems" title="Still running on a register?">
            Four questions every hostel owner asks. Switch to see how the answer changes.
          </SectionHead>
          <div className="rise"><OldNew /></div>
        </div>
      </section>

      <section className={`${wrap} ${section}`} aria-labelledby="features">
        <SectionHead id="features" title="Everything a hostel needs">
          Choose a job to see its screen in the app. Tap the screen to make it larger.
        </SectionHead>
        <FeatureExplorer items={explorer} />
        <p className="mt-8"><Link className={btn("soft", "lg")} href="/features/">See all features <Icon name="arrowRight" className={arrow} /></Link></p>
      </section>

      <section className={`${panel} on-dark bg-brand text-white/85`} aria-labelledby="remind">
        <div className={`${wrap} ${section} grid items-center gap-x-16 lg:grid-cols-[1fr_1.35fr]`}>
          <div className="rise mb-10 lg:mb-0">
            <h2 id="remind" className="h-section text-white">Reminders that write themselves</h2>
            <p className={`${lead} mt-4`}>
              The name, amount and date are filled in for each student. The message opens in your own WhatsApp and you tap
              send, so it is free.
            </p>
            <Link className={`${btn("night")} mt-6`} href="/features/dues-reminders/">See how reminders work <Icon name="arrowRight" className={arrow} /></Link>
          </div>
          <div className="rise"><ReminderDemo /></div>
        </div>
      </section>

      <section className={`${wrap} ${section}`} id="how-it-works" aria-labelledby="how">
        <SectionHead id="how" title="Start in three steps" />
        <Path items={STEPS} />
        <p className="mt-8"><Link className={arrowLink} href="/getting-started/">Read the getting-started guide <Icon name="arrowRight" className={arrow} /></Link></p>
      </section>

      <section className={`${wrap} pb-16 md:pb-28`} aria-labelledby="made-for">
        <SectionHead id="made-for" title="Made for owners and their teams" />
        <ul className="border-t border-line">
          {MADE_FOR.map((m) => (
            <li key={m.title} className="rise border-b border-line">
              <Link href={m.href} className="group/btn grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 rounded-2xl py-6 transition-all duration-300 ease-out-soft hover:bg-brand hover:px-6 md:grid-cols-[1fr_1.2fr_auto] md:py-8">
                <h3 className="text-2xl leading-tight tracking-tight transition-colors group-hover/btn:text-white md:text-4xl">{m.title}</h3>
                <p className="col-start-1 text-lg leading-snug transition-colors group-hover/btn:text-white md:col-start-2">{m.text}</p>
                <Icon name="arrowRight" className={`${arrow} col-start-2 row-span-2 row-start-1 size-7 text-brand group-hover/btn:text-white md:col-start-3 md:row-span-1`} />
              </Link>
            </li>
          ))}
        </ul>
        <ul className="rise-group mt-12 grid grid-cols-2 gap-x-5 gap-y-8 md:gap-x-10 lg:grid-cols-4">
          {PROMISES.map((h) => (
            <li key={h.title}>
              <Icon name={h.icon} className="size-8 text-brand" />
              <strong className="mt-3 block text-lg leading-snug md:text-xl">{h.title}</strong>
              <span className="mt-1 block">{h.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
