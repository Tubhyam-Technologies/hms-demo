import Link from "next/link";
import { Icon } from "@/lib/icons";
import { pageMeta, waLink } from "@/lib/seo";
import { Md } from "@/lib/md";
import { btn, iconBox, section, wrap } from "@/lib/styles";
import { CtaBand, Note, PageHero, SectionHead } from "@/components/ui";
import BedCalculator from "@/components/BedCalculator";
import site from "@/site.config";

export const metadata = pageMeta({
  title: "Pricing — pay only for occupied beds",
  description:
    "Hostel Saathi pricing: pay only for occupied beds (minimum 10 per hostel), 3, 6 or 12-month plans with up to 20% off, Basic, Standard and Pro plans, and a 14-day free trial.",
  path: "/pricing/",
});

const PLANS = [
  {
    name: "Basic",
    for: "Rooms, students and rent collection.",
    items: ["Rooms and bed map", "Students: check-in to check-out", "Automatic bills", "Payments and receipts", "Dues"],
  },
  {
    name: "Standard",
    for: "Basic, plus everything for running costs and staff.",
    items: ["Everything in Basic", "Expenses and approvals", "Registers and utility bills", "Maintenance tickets", "Staff attendance and salary", "Food: menu, meals and tiffin"],
  },
  {
    name: "Pro",
    for: "Standard, plus tools that save the most time and show profit.",
    featured: true,
    items: ["Everything in Standard", "Bill photo reading", "P&L and reports", "Month close", "Building rent and property costs", "WhatsApp reminders to many students"],
  },
];

const HOW = [
  { icon: "bed", title: "Only for occupied beds", text: "You pay for the month's **average occupied beds**, with a minimum of 10 beds per hostel. Empty beds cost nothing." },
  { icon: "coins", title: "Unused beds become credit", text: "If you prepaid for more beds than you used, the difference becomes credit for next month. Nothing is wasted." },
  { icon: "userCheck", title: "Check-ins never blocked", text: "Even if you fill more beds than you paid for, you can always check in a new student." },
];
const PERIODS = [["3 months", "Normal rate"], ["6 months", "10% off"], ["1 year", "20% off"]];
const ENDS = [
  { title: "Plan ends", text: "Renew by UPI to carry on without a break.", bar: "bg-good" },
  { title: "7 days grace", text: "Everything keeps working as normal.", bar: "bg-amber-400" },
  { title: "30 days read-only", text: "See everything, but you can't add anything new.", bar: "bg-orange-700" },
  { title: "Suspended", text: "Your data is kept for 90 days and you can still download it.", bar: "bg-slate-500" },
];

export default function PricingPage() {
  const ask = waLink("Hi, please share Hostel Saathi pricing. My hostel has ___ beds.");
  return (
    <>
      <PageHero
        title="Pay only for beds that are filled"
        lead="Simple and fair. Contact us for the rate for your hostel."
        crumbs={[{ label: "Pricing" }]}
      >
        <Link className={`${btn("primary", "lg")} mt-8`} href="/contact/">Contact us for pricing</Link>
      </PageHero>

      <section className={`${wrap} ${section}`} aria-labelledby="calc-h">
        <SectionHead id="calc-h" title="How many beds will you pay for?">Move the sliders to match your hostel.</SectionHead>
        <BedCalculator whatsappNumber={site.whatsappNumber} />
      </section>

      <section className={`${wrap} pb-16 md:pb-28`} aria-labelledby="how-pay">
        <SectionHead id="how-pay" title="How you pay" />
        <ul className="rise-group grid gap-x-12 gap-y-10 md:grid-cols-3">
          {HOW.map((h) => (
            <li key={h.title} className="rounded-card border border-line bg-white p-6">
              <span className={iconBox}><Icon name={h.icon} className="size-5.5" /></span>
              <h3 className="mt-4 text-2xl leading-tight">{h.title}</h3>
              <p className="mt-2"><Md>{h.text}</Md></p>
            </li>
          ))}
        </ul>
        <h3 className="mt-16 mb-5 text-2xl">Pay by UPI for 3 months, 6 months or a year</h3>
        <dl className="grid gap-3 sm:grid-cols-3">
          {PERIODS.map(([period, off], i) => (
            <div key={period} className={`flex flex-wrap items-baseline justify-between gap-x-4 rounded-card p-6 ${i === 2 ? "bg-brand text-white shadow-[0_16px_36px_-16px_rgb(37_99_235/.6)]" : "border border-line bg-white"}`}>
              <dt className="text-lg">{period}</dt>
              <dd className={`text-3xl font-semibold tracking-tight ${i === 2 ? "text-white" : "text-ink"}`}>{off}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-mist" aria-labelledby="plans">
        <div className={`${wrap} ${section}`}>
          <SectionHead id="plans" title="Three plans">Start with the free trial. It has every Pro feature. Then pick the plan that fits.</SectionHead>
          <div className="rise-group grid items-stretch gap-4 lg:grid-cols-3">
            {PLANS.map((p) => (
              <div key={p.name} className={`flex flex-col rounded-card p-7 md:p-9 ${p.featured ? "on-dark bg-brand text-white/85 shadow-[0_24px_50px_-20px_rgb(37_99_235/.6)] lg:-my-3 lg:py-12" : "border border-line bg-white"}`}>
                <h3 className={`text-3xl tracking-tight ${p.featured ? "text-white" : ""}`}>{p.name}</h3>
                <p className="mt-2 text-lg leading-snug">{p.for}</p>
                {p.featured && <p className="mt-3 self-start rounded-full bg-white/15 px-3 py-1 text-sm font-semibold text-white">Included in the free trial</p>}
                <ul className="mt-6 mb-8 grid gap-3">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-3"><Icon name="check" className={`mt-1 size-5 shrink-0 ${p.featured ? "text-white" : "text-good"}`} /> {it}</li>
                  ))}
                </ul>
                <Link className={`${btn(p.featured ? "white" : "outline")} mt-auto`} href="/contact/">Contact us for pricing</Link>
              </div>
            ))}
          </div>
          <Note tone="green" icon="sparkles" title="14-day free trial with all Pro features" className="mt-4">
            No payment needed to start. We set up your account and help you add your first hostel.
          </Note>
        </div>
      </section>

      <section className={`${wrap} ${section}`} aria-labelledby="ends">
        <SectionHead id="ends" title="What happens when a plan ends">You never lose your data suddenly. Renew at any point to continue as normal.</SectionHead>
        <ol className="rise-group grid grid-cols-2 gap-x-2 gap-y-8 lg:grid-cols-4">
          {ENDS.map((e) => (
            <li key={e.title}>
              <span aria-hidden="true" className={`block h-2.5 rounded-full ${e.bar}`} />
              <h3 className="mt-4 text-xl leading-tight md:text-2xl">{e.title}</h3>
              <p className="mt-1 pr-2 md:pr-6">{e.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-lg">
          Questions about pricing? <Link className="link" href="/contact/">Contact us</Link> or{" "}
          <a className="link" href={ask} target="_blank" rel="noopener noreferrer">ask on WhatsApp</a>.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
