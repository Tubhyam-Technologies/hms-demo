import Link from "next/link";
import { Icon } from "@/lib/icons";
import { pageMeta } from "@/lib/seo";
import { arrow, arrowLink, btn, iconBox, lead, section, wrap } from "@/lib/styles";
import { CtaBand, FeatureLink, Path, SectionHead } from "@/components/ui";
import HeroVisual from "@/components/HeroVisual";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import BedDemo from "@/components/BedDemo";
import OldNew from "@/components/OldNew";
import FeatureExplorer from "@/components/FeatureExplorer";
import ReminderDemo from "@/components/ReminderDemo";
import { featureBySlug, HOME_HIGHLIGHTS } from "@/content/features";
import { JsonLd, softwareLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Hostel Saathi: Hostel & PG Management App for India",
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
  { icon: "home", href: "/roles/#owner", title: "One hostel or PG", text: "Replace the register and Excel with one app." },
  { icon: "building", href: "/roles/#owner", title: "Many hostels and partners", text: "Every hostel separate. Partners get full owner rights." },
  { icon: "users", href: "/roles/#manager", title: "Hostel staff", text: "Managers, accountants and caretakers see only what they need." },
];

const MODULES = [
  { icon: "bed", label: "Rooms & beds" },
  { icon: "userCheck", label: "Check-in" },
  { icon: "receipt", label: "Bills" },
  { icon: "bell", label: "Dues reminders" },
  { icon: "wallet", label: "Expenses" },
  { icon: "users", label: "Staff & salary" },
  { icon: "utensils", label: "Food & tiffin" },
  { icon: "chart", label: "Reports & P&L" },
];

const NEW_IN_APP = [
  { icon: "sheet", title: "Rooms and students from Excel", text: "Already have a list? Add every room, bed and student, past students too, from one Excel file.", href: "/guides/add-rooms-from-excel/" },
  { icon: "building", title: "Many floors in one go", text: "Type 101 to 110, tap **Add another floor**, and the next floor fills in by itself.", href: "/features/bed-map/" },
  { icon: "bell", title: "Alerts on your phone", text: "Approvals, payments sent by students and a morning summary, in English or Hindi.", href: "/guides/turn-on-phone-notifications/" },
  { icon: "receipt", title: "Your logo on bills", text: "Add your logo, colour and footer to each hostel's bills and receipts.", href: "/guides/set-your-bill-format/" },
  { icon: "trash", title: "Clean up old students", text: "Delete students who left long ago. Their bills stay safe for your accounts.", href: "/guides/delete-students-who-have-left/" },
  { icon: "utensils", title: "Food from Excel", text: "Add dishes, the weekly menu, tiffin customers and extra meals from Excel.", href: "/features/food/" },
];

const PROMISES = [
  { icon: "smartphone", title: "Works on any phone", text: "Put it on your home screen. It opens like an app and sends alerts." },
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
      <section className="hero-bg relative overflow-hidden border-b border-line">
        <div className={`${wrap} relative grid items-center gap-x-12 gap-y-10 pt-10 pb-12 md:pt-16 lg:grid-cols-[1fr_1.05fr] lg:pt-20 lg:pb-24`}>
          <div className="min-w-0 text-center lg:text-left">
            <p className="eyebrow">Hostel & PG management app</p>
            <h1 className="h-display mt-5">Run every hostel <span className="hl">from your phone</span></h1>
            <p className={`${lead} mx-auto mt-5 max-w-[34em] lg:mx-0`}>
              Rooms, students, rent, dues, expenses, staff, food and profit. One simple app, in English or हिंदी.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link className={btn("primary", "lg")} href="/contact/">Book a free demo <Icon name="arrowRight" className={arrow} /></Link>
              <a className={btn("outline", "lg")} href="#try"><Icon name="bed" className="size-5" /> Try the bed map</a>
            </div>
            <ul className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[.95rem] font-medium lg:justify-start">
              {["14-day free trial", "Works on any phone"].map((t) => (
                <li key={t} className="flex items-center gap-1.5"><Icon name="checkCircle" className="size-4.5 text-accent" /> {t}</li>
              ))}
            </ul>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* Everything the app covers, at a glance */}
      <section aria-label="What the app covers" className="border-b border-line bg-white">
        <ul data-clip className={`${wrap} flex gap-2.5 overflow-x-auto py-5 [scrollbar-width:none] lg:justify-between`}>
          {MODULES.map((m) => (
            <li key={m.label} className="flex shrink-0 items-center gap-2 rounded-full bg-mist px-3.5 py-2 text-[.95rem] font-semibold text-ink">
              <Icon name={m.icon} className="size-4.5 text-brand" /> {m.label}
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} ${section}`} id="try" aria-labelledby="try-h">
        <SectionHead id="try-h" title="Try it: tap a bed" center>
          Check in a student, give notice or finish a repair, and watch the map change. This is a sample hostel, so you
          can&apos;t break anything.
        </SectionHead>
        <div className="rise"><BedDemo wide /></div>
      </section>

      <section className="bg-mist" aria-labelledby="problems">
        <div className={`${wrap} ${section} grid items-center gap-x-16 lg:grid-cols-[1fr_1.25fr]`}>
          <SectionHead id="problems" title="Still running on a register?">
            Four questions every hostel owner asks. Switch to see how the answer changes.
          </SectionHead>
          <div className="rise"><OldNew /></div>
        </div>
      </section>

      <section className={`${wrap} ${section}`} aria-labelledby="features">
        <SectionHead id="features" title="Everything a hostel needs" center>
          Choose a job to see its screen in the app. Tap the screen to make it larger.
        </SectionHead>
        <FeatureExplorer items={explorer} />
        <p className="mt-10 text-center"><Link className={btn("outline", "lg")} href="/features/">See all features <Icon name="arrowRight" className={arrow} /></Link></p>
      </section>

      <section className={`${wrap} pb-16 md:pb-24`} aria-labelledby="new-h">
        <SectionHead id="new-h" title="New in Hostel Saathi" center>
          We keep adding what hostel owners ask for. These came in December.
        </SectionHead>
        <ul className="rise-group grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {NEW_IN_APP.map((n) => (
            <li key={n.title}><FeatureLink href={n.href} icon={n.icon} title={n.title}>{n.text}</FeatureLink></li>
          ))}
        </ul>
      </section>

      <section className="on-dark relative isolate overflow-hidden bg-dark text-[#cfcabb]" aria-labelledby="remind">
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50%_70%_at_90%_10%,rgb(43_74_203/.35),transparent_70%),radial-gradient(40%_60%_at_0%_100%,rgb(37_211_102/.14),transparent_70%)]" />
        <div className={`${wrap} ${section} grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.25fr]`}>
          <div className="rise">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white"><WhatsAppIcon className="size-4 text-[#25d366]" /> Free reminders on WhatsApp</p>
            <h2 id="remind" className="h-section mt-5 text-white">Reminders that write themselves</h2>
            <p className={`${lead} mt-4`}>
              The name, amount and date are filled in for each student. The message opens in your own WhatsApp and you tap
              send, so it is free.
            </p>
            <Link className={`${btn("white")} mt-7`} href="/features/dues-reminders/">See how reminders work <Icon name="arrowRight" className={arrow} /></Link>
          </div>
          <div className="rise"><ReminderDemo /></div>
        </div>
      </section>

      <section className={`${wrap} ${section}`} id="how-it-works" aria-labelledby="how">
        <SectionHead id="how" title="Start in three steps" center />
        <Path items={STEPS} />
        <p className="mt-8 text-center"><Link className={arrowLink} href="/getting-started/">Read the getting-started guide <Icon name="arrowRight" className={arrow} /></Link></p>
      </section>

      <section className="bg-mist" aria-labelledby="made-for">
        <div className={`${wrap} ${section}`}>
          <SectionHead id="made-for" title="Made for owners and their teams" center />
          <ul className="rise-group grid gap-4 md:grid-cols-3">
            {MADE_FOR.map((m) => (
              <li key={m.title}>
                <Link href={m.href} className="group/btn flex h-full flex-col rounded-card border border-line bg-white p-6 transition duration-300 hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-[0_16px_36px_-18px_rgb(21_20_15/.3)] md:p-7">
                  <span className={iconBox}><Icon name={m.icon} className="size-5.5" /></span>
                  <h3 className="mt-5 text-xl leading-snug">{m.title}</h3>
                  <p className="mt-2 mb-5">{m.text}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 font-semibold text-brand">See what they can do <Icon name="arrowRight" className={arrow} /></span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="rise-group mt-12 grid grid-cols-2 gap-x-5 gap-y-8 md:mt-16 lg:grid-cols-4">
            {PROMISES.map((h) => (
              <li key={h.title} className="flex flex-col items-center text-center">
                <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand ring-1 ring-line"><Icon name={h.icon} className="size-6" /></span>
                <strong className="mt-4 block text-[1.05rem] leading-snug">{h.title}</strong>
                <span className="mt-1 block text-[.95rem]">{h.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={softwareLd} />
    </>
  );
}
