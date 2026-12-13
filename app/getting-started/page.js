import Link from "next/link";
import { Icon } from "@/lib/icons";
import { Md } from "@/lib/md";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero, Screenshot } from "@/components/ui";

export const metadata = pageMeta({
  title: "Getting started — set up your hostel step by step",
  description:
    "Set up Hostel Saathi in an afternoon: sign in, choose English or Hindi, add your hostel, add rooms and beds in bulk, add staff, check in students and make your first bills.",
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
      "Sign in with **email and password**, or with your **mobile number and OTP**.",
      "Choose **English** or **हिंदी**. You can change it later in **My profile**.",
    ],
    shot: { file: "gs-sign-in.png", caption: "Sign in with mobile OTP, in Hindi", frame: "phone" },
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
      "Go to **Rooms → Add rooms → Many rooms**.",
      "Type the first and last room number (for example 101 to 110), the floor, beds per room, AC or non-AC, and the rent.",
      "Tap **Save**. All beds are created at once. Repeat for each floor.",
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
      "Open the **Bed map**, tap a bed and tap **Check in**.",
      "Rent fills in from the bed. Enter the deposit, tick consent and add the ID proof.",
      "Move existing students in the same way — use their real check-in date.",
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
];

export default function GettingStarted() {
  return (
    <>
      <PageHero
        title="Getting started"
        lead="Seven simple steps from sign-in to your first bills. Most owners finish in an afternoon."
        crumbs={[{ label: "Getting started" }]}
      />
      <div className="container section">
        <div className="note note-blue mt-0">
          <Icon name="clock" />
          <p>
            <span className="note-title">Every step can be skipped</span>
            Do what you can now and finish the rest later. The app remembers where you stopped.
          </p>
        </div>
        <ol className="gs-steps mt-40">
          {STEPS.map((s, i) => (
            <li key={s.title} className="gs-step">
              <div>
                <span className="gs-num" aria-hidden="true">{i + 1}</span>
                <h2><span className="sr-only">Step {i + 1}: </span>{s.title}</h2>
                <ul className="check-list">
                  {s.text.map((t, j) => <li key={j}><Icon name="check" /><span><Md>{t}</Md></span></li>)}
                </ul>
              </div>
              <Screenshot {...s.shot} />
            </li>
          ))}
        </ol>
        <p className="mt-40">
          Next: read the <Link href="/guides/">guides</Link> for daily tasks, or see{" "}
          <Link href="/roles/">what each person on your team can do</Link>.
        </p>
      </div>
      <CtaBand />
    </>
  );
}
