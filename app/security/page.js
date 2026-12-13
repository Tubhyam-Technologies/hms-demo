import Link from "next/link";
import { Icon } from "@/lib/icons";
import { pageMeta } from "@/lib/seo";
import { Md } from "@/lib/md";
import { section, wrap } from "@/lib/styles";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata = pageMeta({
  title: "Security & privacy — how your data is kept safe",
  description:
    "How Hostel Saathi protects your data: separate data per business, role-based access, encrypted passwords, masked ID numbers, DPDP consent, nightly encrypted backups and audit log.",
  path: "/security/",
});

const POINTS = [
  { icon: "building", title: "Your business is separate", text: "Each business's data is fully separate. No other business can see it." },
  { icon: "users", title: "Each person sees only their part", text: "Staff see only the hostels they are given, and only the screens their role allows." },
  { icon: "lock", title: "Owner-only money screens", text: "P&L, building rent, salary run and month close are for owners only." },
  { icon: "key", title: "Safe passwords and devices", text: "Passwords are stored encrypted. Sign out every other device any time from **My profile**." },
  { icon: "eye", title: "ID numbers masked", text: "Only the last 4 digits of Aadhaar or other ID numbers are stored. ID photos are private." },
  { icon: "checkCircle", title: "Student consent recorded", text: "Privacy consent is recorded at check-in, as the DPDP Act expects. Old students' personal data is removed after the number of years you choose." },
  { icon: "download", title: "Download all your data", text: "Get everything in Excel, any time. Your data is yours." },
  { icon: "trash", title: "Close your account yourself", text: "The owner can close the business account from settings, without asking anyone." },
  { icon: "database", title: "Nightly encrypted backups", text: "Your data is backed up every night, encrypted, and we regularly check that backups can be restored." },
  { icon: "history", title: "Audit log", text: "Every important change — who did it and when — is recorded in an audit log." },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        title="Security & privacy"
        lead="Your hostel's money and your students' details are private. Here is how we keep them safe, in plain words."
        crumbs={[{ label: "Security" }]}
      />
      <div className={`${wrap} ${section}`}>
        <ul className="grid gap-x-16 md:grid-cols-2">
          {POINTS.map((p) => (
            <li key={p.title} className="rise flex gap-5 border-b border-line py-7">
              <span className="grid size-13 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand"><Icon name={p.icon} className="size-7" /></span>
              <div className="min-w-0">
                <h2 className="text-2xl leading-tight">{p.title}</h2>
                <p className="mt-1.5"><Md>{p.text}</Md></p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-lg">
          Questions about privacy? <Link className="link" href="/contact/">Talk to us</Link>. See also{" "}
          <Link className="link" href="/roles/">who can do what</Link>.
        </p>
      </div>
      <CtaBand />
    </>
  );
}
