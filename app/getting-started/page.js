import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { wrap } from "@/lib/styles";
import { CheckList, CtaBand, Note, PageHero, Screenshot } from "@/components/ui";

export const metadata = pageMeta({
  title: "Getting started: set up your hostel step by step",
  description:
    "Set up Hostel Saathi in an afternoon: sign in, choose English or Hindi, add your hostel, add rooms and students from Excel, add staff, make your first bills and get alerts on your phone.",
  path: "/getting-started/",
});

const STEPS = [
  {
    title: "We create your business account",
    text: [
      "After your demo, we create your business account and send you the sign-in details.",
      "Your 14-day free trial with all features starts here.",
    ],
    shot: { file: "gs-welcome.png", caption: "Sign-in page: use the details we send you", frame: "phone" },
  },
  {
    title: "Sign in and choose your language",
    text: [
      "Open the sign-in page on your phone or computer.",
      "Type your **email or mobile number** and your **Password**, then tap **Sign in**.",
      "Choose **English** or **हिंदी**. You can change it later in **My profile**.",
    ],
    shot: { file: "gs-sign-in.png", caption: "Sign-in page, in Hindi", frame: "phone" },
  },
  {
    title: "Set up your business: add your hostel",
    text: [
      "The app opens **Set up your business**. Tap **Add hostel**.",
      "Enter the hostel name and address, then the **Billing day** (the day bills are made each month) and the **Bill prefix** (for example SH, for bills like SH/2627/0001).",
      "Set the **Late fee** rule, your **UPI ID** (for the QR on bills) and the **Electricity mode**.",
      "Running more than one hostel? Add each one the same way.",
    ],
    shot: { file: "gs-business-setup.png", caption: "Set up your business: hostel details", frame: "laptop" },
  },
  {
    title: "Add rooms and beds in bulk",
    text: [
      "Go to **Rooms & beds → Add many rooms**.",
      "Type the first and last room number (for example 101 to 110), beds per room and the rent. Tap **Add another floor** for the next floor.",
      "Tap **Add rooms**. All beds are made at once.",
      "Already have a list in Excel? Use **Rooms & beds → Add from Excel** instead.",
    ],
    shot: { file: "gs-add-rooms.png", caption: "Add rooms 101 to 110 in one go", frame: "phone" },
  },
  {
    title: "Add staff and give roles",
    text: [
      "Go to **Staff → Add employee**, or tap **Import from Excel** and fill in our template.",
      "Turn on **Can sign in** only for people who need the app, and pick their role and hostels.",
      "Cooks, guards and cleaners can stay without a login — they are still in attendance and salary.",
    ],
    shot: { file: "gs-add-staff.png", caption: "Add staff from the Excel template", frame: "laptop" },
  },
  {
    title: "Check in your students",
    text: [
      "Open **Rooms & beds**, tap a vacant bed and tap **Check in a student**.",
      "Rent fills in from the bed. Enter the deposit, tick consent and add the ID proof.",
      "Have many students already? Use **Students → Add from Excel** to add them all at once, past students too.",
    ],
    shot: { file: "gs-check-in.png", caption: "Check in a student from the bed map", frame: "phone" },
  },
  {
    title: "Generate your first bills",
    text: [
      "Go to **Bills → Generate bills**, pick the month and tap **Generate**.",
      "Check a few drafts, then tap **Issue all** and send them on WhatsApp.",
      "That's it — dues, reminders and reports now run from here.",
    ],
    shot: { file: "gs-first-bills.png", caption: "A draft bill, ready to check and issue", frame: "laptop" },
  },
  {
    title: "Put it on your home screen",
    text: [
      "Add Hostel Saathi to your phone's home screen. It opens like any other app.",
      "Go to **My profile → Phone notifications** and tap **Turn on for this device**.",
      "You get alerts for approvals and payments, and a summary every morning.",
    ],
    shot: { file: "notifications.png", caption: "Alerts for what needs your attention", frame: "phone" },
  },
];

export default function GettingStarted() {
  return (
    <>
      <PageHero
        title="Getting started"
        lead="Eight simple steps from sign-in to alerts on your phone. Most owners finish in an afternoon."
        crumbs={[{ label: "Getting started" }]}
      />
      <div className={`${wrap} py-10 md:py-16`}>
        <Note icon="clock" title="Every step can be skipped">
          Do what you can now and finish the rest later. The app remembers where you stopped.
        </Note>
        <ol className="mt-12 md:mt-20">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative grid items-center gap-x-16 gap-y-8 pb-16 pl-16 not-last:before:absolute not-last:before:top-14 not-last:before:bottom-2 not-last:before:left-[23px] not-last:before:w-0.5 not-last:before:bg-line md:pb-24 md:pl-24 lg:grid-cols-[1fr_1.05fr]">
              <span aria-hidden="true" className="absolute top-0 left-0 grid size-12 place-items-center rounded-xl bg-brand text-2xl font-bold text-white shadow-[0_8px_18px_-8px_rgb(43_74_203/.7)]">{i + 1}</span>
              <div className="min-w-0 self-start pt-1 lg:pt-0">
                <h2 className="mb-5 text-3xl leading-tight tracking-tight md:text-4xl"><span className="sr-only">Step {i + 1}: </span>{s.title}</h2>
                <CheckList items={s.text} />
              </div>
              <div className="rise relative -ml-16 rounded-card border border-line bg-mist px-5 py-8 sm:ml-0 md:px-8 md:py-10"><Screenshot {...s.shot} small /></div>
            </li>
          ))}
        </ol>
        <p className="text-lg">
          Next: read the <Link className="link" href="/guides/">guides</Link> for daily tasks, or see{" "}
          <Link className="link" href="/roles/">what each person on your team can do</Link>.
        </p>
      </div>
      <div className="h-8 md:h-16" />
      <CtaBand />
    </>
  );
}
