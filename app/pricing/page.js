import Link from "next/link";
import { Icon } from "@/lib/icons";
import { pageMeta, waLink } from "@/lib/seo";
import { PageHero, CtaBand } from "@/components/ui";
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

export default function PricingPage() {
  const ask = waLink("Hi, please share Hostel Saathi pricing. My hostel has ___ beds.");
  return (
    <>
      <PageHero
        title="Pricing"
        lead="Simple and fair: you pay only for beds that are occupied. Contact us for the rate for your hostel."
        crumbs={[{ label: "Pricing" }]}
      >
        <div className="btn-row">
          <Link className="btn btn-accent btn-lg" href="/contact/">Contact us for pricing</Link>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="calc-h">
        <div className="container">
          <div className="section-head">
            <h2 id="calc-h">How many beds will you pay for?</h2>
            <p>Move the sliders to match your hostel.</p>
          </div>
          <BedCalculator whatsappNumber={site.whatsappNumber} />
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="how-pay">
        <div className="container">
          <div className="section-head">
            <h2 id="how-pay">How you pay</h2>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <span className="card-icon"><Icon name="bed" /></span>
              <h3>Only for occupied beds</h3>
              <p className="card-text">
                You pay for the month&apos;s <strong>average occupied beds</strong>, with a minimum of 10 beds per hostel.
                Empty beds cost nothing.
              </p>
            </div>
            <div className="card">
              <span className="card-icon"><Icon name="coins" /></span>
              <h3>Unused beds become credit</h3>
              <p className="card-text">
                If you prepaid for more beds than you used, the difference becomes credit for next month. Nothing is
                wasted.
              </p>
            </div>
            <div className="card">
              <span className="card-icon"><Icon name="userCheck" /></span>
              <h3>Check-ins never blocked</h3>
              <p className="card-text">
                Even if you fill more beds than you paid for, you can always check in a new student.
              </p>
            </div>
          </div>

          <h3 className="mt-40">Pay for 3 months, 6 months or a year</h3>
          <div className="table-wrap">
            <table>
              <caption className="sr-only">Payment periods and discounts</caption>
              <thead>
                <tr><th scope="col">Period</th><th scope="col">Discount</th><th scope="col">Payment</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">3 months</th><td>—</td><td>UPI</td></tr>
                <tr><th scope="row">6 months</th><td><strong>10% off</strong></td><td>UPI</td></tr>
                <tr><th scope="row">1 year</th><td><strong>20% off</strong></td><td>UPI</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="plans">
        <div className="container">
          <div className="section-head">
            <h2 id="plans">Three plans</h2>
            <p>Start with the free trial — it has every Pro feature. Then pick the plan that fits.</p>
          </div>
          <div className="grid grid-3">
            {PLANS.map((p) => (
              <div key={p.name} className={`card plan${p.featured ? " plan-featured" : ""}`}>
                {p.featured && <span className="plan-badge">Included in the free trial</span>}
                <h3 className="card-title" style={{ fontSize: "1.4rem" }}>{p.name}</h3>
                <p className="card-text">{p.for}</p>
                <ul className="check-list">
                  {p.items.map((it) => <li key={it}><Icon name="check" /><span>{it}</span></li>)}
                </ul>
                <Link className={`btn ${p.featured ? "btn-accent" : "btn-outline"}`} href="/contact/">
                  Contact us for pricing
                </Link>
              </div>
            ))}
          </div>
          <div className="note note-green">
            <Icon name="sparkles" />
            <p>
              <span className="note-title">14-day free trial with all Pro features</span>
              No payment needed to start. We set up your account and help you add your first hostel.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="ends">
        <div className="container">
          <div className="section-head">
            <h2 id="ends">What happens when a plan ends</h2>
            <p>You never lose your data suddenly. Renew at any point to continue as normal.</p>
          </div>
          <ol className="timeline">
            <li><strong>Plan ends</strong>Renew by UPI to carry on without a break.</li>
            <li><strong>7 days grace</strong>Everything keeps working as normal.</li>
            <li><strong>30 days read-only</strong>See everything, but you can&apos;t add anything new.</li>
            <li><strong>Suspended</strong>Your data is kept for 90 days and you can still download it.</li>
          </ol>
          <p className="mt-40">
            Questions about pricing? <Link href="/contact/">Contact us</Link> or{" "}
            <a href={ask} target="_blank" rel="noopener noreferrer">ask on WhatsApp</a>.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
