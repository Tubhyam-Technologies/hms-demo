# Hostel Saathi — product & help website

A static website for the Hostel Saathi hostel management app, built with **Next.js (React)** and exported as plain HTML.
It has no server and no database, so it hosts free on Vercel, Netlify or Cloudflare Pages.

Pages: Home, Features (overview + 14 feature pages), Who it's for, Getting started, Guides (25 articles with search),
Pricing, Security & privacy, FAQ, Book a demo / Contact, and a 404 page. It also has `sitemap.xml` and `robots.txt`.

---

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install        # once
npm run dev        # open http://localhost:3000 — changes show live
```

Build the final static site (output goes to the `out/` folder):

```bash
npm run build
npm run check                          # checks links, titles, descriptions, alt text
node scripts/check-site.mjs --overflow # also checks no sideways scroll at 360 px (needs Chrome or Edge)
```

## 2. Change the fill-ins (one file)

Everything lives in **`site.config.js`**:

| Setting          | What it is                                                     |
| ---------------- | -------------------------------------------------------------- |
| `companyName`    | Shown in "← COMPANY NAME", the footer and the © line           |
| `companySite`    | The "Back to company site" link                                |
| `appUrl`         | The **Sign in** button                                         |
| `phoneDisplay`   | Phone as shown on the page                                     |
| `phoneTel`       | Phone for `tel:` links (`+91…`)                                |
| `whatsappNumber` | Digits only, with country code, for `wa.me` links              |
| `email`          | Contact email                                                  |
| `siteUrl`        | **This site's own address** (used in sitemap, canonical, Open Graph). Set it after you deploy. |
| `logoFile`       | Leave `""` for the text logo with a bed icon, or put e.g. `"/logo.svg"` after adding the file to `public/` |

Then run `npm run build` again (or just push; the host rebuilds it).

Page text is in `content/` (`features.js`, `guides.js`, `faq.js`, `roles.js`) and in `app/**/page.js`.
In content strings, `**Bold**` marks an exact app button or menu name, and `[text](/path/)` makes a link.

## 3. Deploy for free

**Vercel:** push this folder to GitHub, then go to vercel.com → *Add New Project* → import the repo. `vercel.json` already sets the build command (`npm run build`) and the output folder (`out`).

**Netlify:** go to app.netlify.com → *Add new site* → *Import from Git*. `netlify.toml` already sets the build command and publish folder.

**Cloudflare Pages:** go to dash.cloudflare.com → *Workers & Pages* → *Create* → *Pages* → connect the repo.
Set the build command to `npm run build` and the output directory to `out`.

**No Git?** Run `npm run build` and drag the `out/` folder onto Netlify Drop (app.netlify.com/drop).

After the first deploy, put the real address in `siteUrl` and deploy again.

## 4. Replace the screenshots

Every screenshot is a grey placeholder PNG in **`public/screenshots/`**. Save your real screenshot with the **same file name**
and it shows up inside the phone or laptop frame. Use a phone screenshot about 360 × 780 (or any 9:19.5 ratio), and a
laptop screenshot about 1280 × 800 (16:10).

`npm run placeholders` re-creates only *missing* placeholders. It never overwrites your real images.
`npm run placeholders -- --list` prints this list.

| File | Frame | What to show |
| --- | --- | --- |
| add-expense-photo.png | phone | Add expense with a bill photo |
| add-rooms.png | phone | Add many rooms at once (101 to 110) |
| attendance-mark.png | phone | Mark attendance with one tap per person |
| bed-map.png | laptop | Bed map with colours and filters |
| beds-free-soon.png | phone | Beds getting free soon — next 7 / 15 / 30 days |
| bill-pdf.png | phone | Bill PDF with the hostel's UPI QR |
| bill-reading.png | phone | Bill reading: filled boxes marked "check it" |
| building-agreement.png | laptop | Building agreement for a hostel |
| business-numbers.png | laptop | Business numbers: occupancy and collection |
| check-in.png | phone | Check-in form with rent, deposit and ID proof |
| check-out.png | phone | Check out: deposit refund and bed status |
| dashboard-phone.png | phone | Dashboard on a phone (home page hero) |
| dashboard.png | laptop | Dashboard with a card per hostel and to-do list |
| dues-ageing.png | laptop | Dues grouped by days late |
| electricity-settings.png | phone | Electricity settings for a hostel |
| expense-approvals.png | laptop | Expenses to approve |
| generate-bills.png | laptop | Generate bills for the month |
| gs-add-rooms.png | phone | Getting started: add rooms 101 to 110 in one go |
| gs-add-staff.png | laptop | Getting started: add staff from the Excel template |
| gs-business-setup.png | laptop | Getting started: set up your business (hostel details) |
| gs-check-in.png | phone | Getting started: check in a student from the bed map |
| gs-first-bills.png | laptop | Getting started: your first month's bills |
| gs-sign-in.png | phone | Getting started: sign in with email or mobile OTP |
| gs-welcome.png | phone | Getting started: welcome message with sign-in details |
| leave-replacement.png | phone | Leave with a replacement worker |
| milk-month-grid.png | laptop | Milk month grid that works like Excel |
| month-close.png | phone | Month close |
| notifications.png | phone | Bell notifications |
| other-income.png | phone | Add other income |
| post-rent.png | phone | Post rent for the month |
| profit-loss.png | laptop | Profit & loss compared with last year |
| purchases-register.png | laptop | Purchases register with average and last rate |
| receipt.png | phone | Receipt PDF with number |
| record-payment.png | phone | Record a payment |
| remind-many.png | phone | Remind many: pick who to remind |
| reminder-template.png | phone | Reminder message in Hindi |
| salary-run.png | laptop | Salary run for the month |
| student-profile.png | laptop | Student page: bills, payments and deposit ledger |
| ticket-new.png | phone | New maintenance ticket with photos |
| ticket-timeline.png | phone | Ticket timeline |
| tiffin-bills.png | phone | Tiffin bills for the month |
| tiffin-sheet.png | phone | Daily tiffin sheet with − / + |
| upi-confirm.png | laptop | UPI payments to check: Confirm or Reject |
| utility-bills.png | phone | Utility bills with due alerts |
| weekly-menu.png | laptop | Weekly menu grid |

Also replace **`public/og-image.png`** (1200 × 630, the preview image shown when the link is shared on WhatsApp)
and, if you like, `public/favicon.svg`.

## 5. Project layout

```
site.config.js        ← all fill-ins
app/                  ← one folder per page (Next.js App Router)
components/           ← header, footer, cards, screenshot frame, role tabs, guide search, contact form
content/              ← feature, guide, FAQ and role text
lib/                  ← icons (Lucide, inlined), **bold** formatter, SEO helper
public/screenshots/   ← screenshot placeholders → replace with real ones
scripts/              ← placeholder maker and site checker
```
