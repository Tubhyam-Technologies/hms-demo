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

**Cloudflare:** go to dash.cloudflare.com → *Workers & Pages* → *Create* → connect the repo.
Set the build command to `npm run build` and the deploy command to `npx wrangler deploy`. `wrangler.jsonc` tells Cloudflare to
serve the `out/` folder as plain static files. Keep that file: without it Cloudflare tries a Next.js server build, which fails
for this site. The `name` in it should match your project name in the dashboard.
(If you made a classic *Pages* project instead, set the output directory to `out`; no deploy command is needed.)

**No Git?** Run `npm run build` and drag the `out/` folder onto Netlify Drop (app.netlify.com/drop).

After the first deploy, put the real address in `siteUrl` and deploy again.

## 4. Replace the screenshots

The screenshots in **`public/screenshots/`** come from the staging app, with sample names and numbers in place of real ones.
To update one, save the new screenshot with the **same file name**
and it shows up inside the phone or laptop frame. Use a phone screenshot about 360 × 780 (or any 9:19.5 ratio), and a
laptop screenshot about 1280 × 800 (16:10).

`npm run placeholders` re-creates only *missing* placeholders. It never overwrites your real images.
`npm run placeholders -- --list` prints this list.

| File | Frame | What to show |
| --- | --- | --- |
| add-expense-photo.png | phone | Add expense: bill photo, amount and type |
| add-rooms.png | phone | Add many rooms at once (101 to 110) |
| attendance-mark.png | phone | Mark attendance with one tap per person |
| bed-map.png | laptop | Bed map with colours and filters |
| beds-free-soon.png | phone | Beds getting free soon, above the bed map |
| bill-pdf.png | phone | Issued bill with number, PDF and share buttons |
| bill-reading.png | phone | A saved expense with bill number and approval |
| building-agreement.png | laptop | Add the building agreement |
| business-numbers.png | laptop | Business numbers: occupancy and collection |
| check-in.png | phone | Check-in form for a new student |
| check-out.png | phone | Check out: deposit refund and bed status |
| dashboard-phone.png | phone | Dashboard on a phone |
| dashboard.png | laptop | Dashboard with to-do list and this month's money |
| dues-ageing.png | laptop | Dues grouped by days late |
| electricity-settings.png | phone | Hostel settings: late fee, electricity and UPI ID |
| expense-approvals.png | laptop | Expenses list with approval status |
| generate-bills.png | laptop | Generate bills for the month |
| gs-add-rooms.png | phone | Add rooms 101 to 110 in one go |
| gs-add-staff.png | laptop | Add staff from the Excel template |
| gs-business-setup.png | laptop | Set up your business: hostel details |
| gs-check-in.png | phone | Check in a student from the bed map |
| gs-first-bills.png | laptop | A draft bill, ready to check and issue |
| gs-sign-in.png | phone | Sign in with mobile OTP, in Hindi |
| gs-welcome.png | phone | Sign-in page: use the details we send you |
| leave-replacement.png | phone | Leave with a replacement worker |
| milk-month-grid.png | laptop | Milk month grid that works like Excel |
| month-close.png | phone | Month close |
| notifications.png | phone | Bell notifications |
| other-income.png | phone | Add other income |
| post-rent.png | phone | Building & rent: this month's costs |
| profit-loss.png | laptop | Profit & loss, month by month |
| purchases-register.png | laptop | Purchases register with average and last rate |
| record-payment.png | phone | Record a payment |
| remind-many.png | phone | Remind many: pick who to remind |
| reminder-template.png | phone | Reminder message in Hindi |
| salary-run.png | laptop | Staff salary: make the month's salary list |
| student-profile.png | laptop | Student page: stay, rent and deposit ledger |
| ticket-new.png | phone | Raise a maintenance ticket |
| ticket-timeline.png | phone | Ticket page: start work, mark fixed, add notes |
| tiffin-bills.png | phone | Add a tiffin customer |
| tiffin-sheet.png | phone | Tiffin customers: today's tiffins and monthly bills |
| upi-confirm.png | laptop | Payments page with UPI payments sent by students to check |
| utility-bills.png | phone | Add an electricity, water, internet or gas connection |
| weekly-menu.png | laptop | Weekly menu: choose dishes for each meal |

Also replace **`public/og-image.png`** (1200 × 630, the preview image shown when the link is shared on WhatsApp)
and, if you like, `public/favicon.svg`.

## 5. Project layout

```
site.config.js        ← all fill-ins
app/                  ← one folder per page (Next.js App Router)
components/           ← header, footer, cards, screenshot frame, role tabs, guide search, bed map demo, reminder preview, bed calculator
content/              ← feature, guide, FAQ and role text
lib/                  ← icons (Lucide, inlined), **bold** formatter, SEO helper
public/screenshots/   ← screenshot placeholders → replace with real ones
scripts/              ← placeholder maker and site checker
```
