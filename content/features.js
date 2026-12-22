// Content for /features and every /features/<slug>/ page.
// Use **bold** for the app's exact button and menu names.
// shots: file names live in /public/screenshots/ — replace the PNGs with real screenshots later.

export const FEATURE_GROUPS = [
  { id: "rooms-students", name: "Rooms & students" },
  { id: "money-in", name: "Money in" },
  { id: "money-out", name: "Money out" },
  { id: "staff", name: "Staff" },
  { id: "food", name: "Food" },
  { id: "reports", name: "Reports" },
  { id: "business", name: "Business & security" },
];

// Extra cards for the "Business & security" group (they link to other pages).
export const BUSINESS_CARDS = [
  { name: "Roles & permissions", short: "Owner, manager, accountant, caretaker — each sees only their hostels and their rights.", icon: "users", href: "/roles/" },
  { name: "Many hostels & partners", short: "Every hostel kept separate. Give a partner full owner rights with **Make owner**.", icon: "building", href: "/roles/#owner" },
  { name: "Security & privacy", short: "Separate data per business, ID numbers masked, nightly encrypted backups.", icon: "shield", href: "/security/" },
  { name: "Plans & billing", short: "Pay only for occupied beds. 14-day free trial with all features.", icon: "rupee", href: "/pricing/" },
];

export const FEATURES = [
  // ───────────────────────── a) Rooms & bed map
  {
    slug: "bed-map",
    name: "Rooms & bed map",
    short: "Add rooms floor by floor or from Excel, and see every bed on one colour map: vacant, occupied, reserved, leaving soon.",
    icon: "bed",
    group: "rooms-students",
    title: "Rooms & bed map — see every bed at a glance",
    description: "Add one room, many rooms on several floors, or all rooms from Excel. Set rent per room or per bed, and see every bed on a colour bed map with vacant, occupied, reserved and leaving-soon status.",
    what: [
      "Add all your rooms in a few minutes. Hostel Saathi creates the beds for you.",
      "Then see every bed on one colour map. You know at once which beds are free, taken, booked or getting free soon.",
    ],
    showBedLegend: true,
    how: [
      {
        heading: "Add many rooms, floor by floor",
        steps: [
          "Go to **Rooms & beds** and tap **Add many rooms**.",
          "For the first floor, type the **First room number** and **Last room number** — for example 101 to 110.",
          "Tap **Add another floor**. The next line fills in by itself (201 to 210). Add as many floors as you need.",
          "Set **Beds in room** (1 to 20), the rent, and **Rent is charged**: **Per bed (shared room)** or **For the whole room**.",
          "Check the line under the form — for example \"30 rooms on 3 floors, 90 beds\" — and tap **Add rooms**. The beds are made for you (101-A, 101-B and so on).",
        ],
      },
      {
        heading: "Add all rooms from Excel",
        steps: [
          "Go to **Rooms & beds → Add from Excel**.",
          "Download the Excel template. Fill one room per line: room number, floor, beds and rent.",
          "Choose your file and tap **Check**. Any line with a mistake is shown, so you can fix it.",
          "Tap **Add rooms** (the button shows how many). The beds are made for you.",
        ],
      },
      {
        heading: "Change the rent from a date",
        steps: [
          "Open the room and tap **Change rent**.",
          "Enter the new rent and the date it starts from.",
          "Tap **Save**. Bills from that date use the new rent. Older bills stay exactly as they were.",
        ],
      },
      {
        heading: "Use the bed map",
        steps: [
          "Open **Rooms & beds** and pick the hostel to see its bed map. Each bed shows a colour and an icon for its status.",
          "Use the filters at the top: **Floor**, **Sharing**, **AC** and **Status**.",
          "Tap an occupied bed to see the student and their \"until\" date.",
          "Tap a vacant bed and choose **Check in a student** to give it to a student.",
          "Open **Beds getting free soon** and pick **7 days**, **15 days** or **30 days** to plan new admissions.",
        ],
      },
    ],
    good: [
      "A room can have 1 to 20 beds.",
      "The same room number is never added twice. If some rooms already exist, the app names them and offers **Leave them out and add the other rooms**.",
      "Six bed statuses: **Vacant**, **Occupied**, **Reserved**, **Leaving soon**, **Under maintenance** and **Blocked**. Each has its own colour and icon, so it is easy to read for everyone.",
      "Use **Blocked** for a bed you don't want to give to anyone for now.",
      "A new rent applies only from its start date. Old bills and records never change.",
      "**Room history** shows everyone who stayed in a room, with dates.",
    ],
    shots: [
      { file: "bed-map.png", caption: "Bed map with colours and filters", frame: "laptop" },
      { file: "add-rooms.png", caption: "Add many rooms at once (101 to 110)", frame: "phone" },
      { file: "beds-free-soon.png", caption: "Beds getting free soon, above the bed map", frame: "phone" },
    ],
    roles: [
      { role: "Owner / Partner", can: "Everything, in every hostel." },
      { role: "Hostel Manager", can: "Add rooms, change rent, use the bed map — in their own hostels." },
      { role: "Caretaker", can: "See the bed map, change bed status, check students in and out." },
      { role: "Accountant", can: "See rooms and beds, but not change them." },
    ],
    related: ["students", "maintenance", "bills", "dashboard"],
    guides: ["add-rooms-from-excel", "check-in-a-student", "move-a-student-to-another-bed"],
  },

  // ───────────────────────── b) Students
  {
    slug: "students",
    name: "Students: check-in to check-out",
    short: "Check in, reserve, give notice, move bed and check out — or add all students from Excel at once.",
    icon: "userCheck",
    group: "rooms-students",
    title: "Students — check-in to check-out",
    description: "Check in new or returning students, take deposit and ID proof, reserve beds, give notice, move beds and check out with deposit refund — all from your phone.",
    what: [
      "Everything about a student's stay, from the day they arrive to the day they leave.",
      "Rent is filled in from the bed. Deposit, mess, ID proof and privacy consent are taken at check-in, so nothing is missed.",
    ],
    how: [
      {
        heading: "Check in a student",
        steps: [
          "Tap a vacant bed in **Rooms & beds**, or go to **Students → Check in a student**.",
          "Type the student's mobile number. If they stayed with you before, pick their name and their details fill in. If not, tap **New student**.",
          "Check the rent — it is filled in from the bed. Enter the **Deposit** (a part payment is fine) and choose **Mess**: **Yes** or **No**.",
          "Tick the **Privacy consent** box and add at least one ID proof photo (up to 6).",
          "Tap **Check in**. The bed turns occupied.",
        ],
      },
      {
        heading: "Reserve a bed for a future date",
        steps: [
          "In the check-in form, choose a future **Check-in date**.",
          "Tap **Check in**. The bed shows **Reserved**.",
          "When the student arrives, open their page and tap **Mark arrived**.",
        ],
      },
      {
        heading: "Notice, bed change and check-out",
        steps: [
          "**Give notice**: enter the student's last day. The bed shows **Leaving soon**.",
          "**Move bed**: pick the new bed and the date. The new bed's rent applies from that date.",
          "**Check out**: choose to keep or refund the deposit (fully or in part), and set the bed to **Vacant** or **Under maintenance**.",
        ],
      },
      {
        heading: "Add all your students from Excel",
        steps: [
          "Add your rooms first. Then go to **Students → Add from Excel**.",
          "Download the Excel template and fill one student per line, with the bed written as 101-A, 101-B and so on.",
          "Students who have already left: fill their **Check-out date**. They are saved as past students, the bed stays free and no bills are made.",
          "Choose your file and tap **Check**. If a bed is not made yet, tap **Make rooms / beds** and the app makes it.",
          "Tap **Add students** (the button shows how many).",
        ],
      },
      {
        heading: "Delete students who have left (owner)",
        steps: [
          "Open **Students** and choose **Checked out**.",
          "Tick the students you want to remove.",
          "Tap **Delete selected**.",
        ],
      },
    ],
    good: [
      "Only the **last 4 digits** of Aadhaar or any other ID number are stored. ID photos are private.",
      "The **Student page** shows the deposit ledger, appliances, bills, payments, advance and stay history.",
      "**Appliances** (cooler, heater and so on) come from the hostel's rate list and are added to the monthly bill.",
      "Search students by name, mobile, student code, room or bed.",
      "A returning student keeps one record with their full stay history.",
      "Delete is safe: a student with no bills, payments or deposit is deleted for good. If they had bills or payments, their personal details are erased and the bills stay for your accounts.",
      "Students still staying, owing money or with a deposit held are never deleted.",
    ],
    shots: [
      { file: "check-in.png", caption: "Check-in form for a new student", frame: "phone" },
      { file: "student-profile.png", caption: "Student page: stay, rent and deposit ledger", frame: "laptop" },
      { file: "check-out.png", caption: "Check out: deposit refund and bed status", frame: "phone" },
    ],
    roles: [
      { role: "Owner / Partner", can: "Everything, including deleting students who have left." },
      { role: "Hostel Manager", can: "Check in, notice, move bed, check out — in their own hostels." },
      { role: "Caretaker", can: "Check in, check out and bed status." },
      { role: "Accountant", can: "See students, but not change them." },
    ],
    related: ["bed-map", "bills", "payments", "food"],
    guides: ["check-in-a-student", "add-students-from-excel", "give-notice-and-check-out", "delete-students-who-have-left"],
  },

  // ───────────────────────── c) Bills
  {
    slug: "bills",
    name: "Automatic bills",
    short: "One tap makes the month's bills: rent, mess, electricity, appliances. PDF and WhatsApp link.",
    icon: "receipt",
    group: "money-in",
    title: "Automatic bills (invoices) for every student",
    description: "Generate the month's bills in one tap: rent with part-month pro-rata, mess, electricity, appliances and late fees. Issue numbered bills, share PDF and secure WhatsApp links.",
    what: [
      "Make every student's bill for the month in one tap: rent, mess, electricity, appliances, damage and extra meals.",
      "Check them, then issue them with a running number. Send each bill as a PDF or a link on WhatsApp.",
    ],
    how: [
      {
        heading: "Make the month's bills",
        steps: [
          "Go to **Bills → Generate bills** and pick the month.",
          "Tap **Generate**. A draft bill is made for every student.",
          "Open any draft to **Add charge** or **Add discount**, or change the **Due date**.",
          "When everything looks right, tap **Issue** on one bill, or **Issue all**.",
        ],
      },
      {
        heading: "Send a bill",
        steps: [
          "Open the bill.",
          "Tap **PDF** to download it, or **Share link**.",
          "Tap **Send on WhatsApp**. Your WhatsApp opens with the link ready to send.",
        ],
      },
      {
        heading: "Your own bill and receipt look",
        steps: [
          "Go to **Hostels**, open the hostel and tap **Bill format**.",
          "Add your **Logo**, pick a **Colour**, and write the **Title**, the lines under the hostel name and the footer.",
          "See the **Preview**, or download a **Sample PDF**.",
          "Tap **Save format**. New bills and receipts of this hostel use it.",
        ],
      },
      {
        heading: "Fix a mistake in an issued bill",
        steps: [
          "Open the issued bill and tap **Credit note**.",
          "Enter the amount to take off and the reason.",
          "Tap **Save**. The student's dues go down by that amount.",
        ],
      },
    ],
    example: {
      title: "Example: part month",
      text: "Rent is ₹6,000 a month. A student joins on 16 June (a 30-day month), so they stay 15 days. Their first bill is ₹6,000 × 15 ÷ 30 = **₹3,000**.",
    },
    good: [
      "Pressing **Generate bills** twice is safe. It never makes double bills.",
      "Draft bills update themselves when a student checks in, moves bed or leaves.",
      "An issued bill **can't be edited**. To correct it, make a **credit note**.",
      "Bill numbers run in order: your prefix / financial year / number — for example **PREFIX/2627/0001** for 2026–27.",
      "Electricity is set for each hostel: **Included in rent**, **Fixed per student**, **Room meter × rate**, or **Room bill shared by days** stayed.",
      "Late fee: each hostel sets its own rule. It is added daily after the due date and can be waived with a reason.",
      "The share link is secure and works for **60 days**. It shows the bill and your hostel's UPI QR.",
    ],
    shots: [
      { file: "generate-bills.png", caption: "Generate bills for the month", frame: "laptop" },
      { file: "bill-pdf.png", caption: "Issued bill with number, PDF and share buttons", frame: "phone" },
      { file: "electricity-settings.png", caption: "Hostel settings: late fee, electricity and UPI ID", frame: "phone" },
    ],
    roles: [
      { role: "Owner / Partner", can: "Everything, including bill and late-fee settings." },
      { role: "Hostel Manager", can: "Generate, edit drafts, issue, credit notes, waive late fee." },
      { role: "Accountant", can: "Generate, issue and correct bills." },
      { role: "Caretaker", can: "See bills." },
    ],
    related: ["payments", "dues-reminders", "students", "reports"],
    guides: ["generate-and-issue-bills", "add-a-discount-or-extra-charge", "correct-an-issued-bill"],
  },

  // ───────────────────────── d) Payments
  {
    slug: "payments",
    name: "Payments & receipts",
    short: "Record cash, UPI, bank or cheque. Oldest dues paid first, extra becomes advance. UPI checks.",
    icon: "wallet",
    group: "money-in",
    title: "Payments & receipts — cash, UPI, bank, cheque",
    description: "Record payments by cash, UPI, bank or cheque. The oldest dues are paid first, extra money becomes an advance, and students can pay by UPI QR for staff to confirm.",
    what: [
      "Record every rupee that comes in and give a numbered receipt.",
      "Students can also pay by UPI QR from their bill link. The money counts only after your staff confirm it.",
    ],
    how: [
      {
        heading: "Record a payment",
        steps: [
          "Open the student, or go to **Payments → Record payment**.",
          "Enter the amount and choose the mode: **Cash**, **UPI**, **Bank** or **Cheque**.",
          "Tap **Save**. The payment clears the oldest month first.",
          "A receipt is made. Tap **PDF** or **Send on WhatsApp**.",
        ],
      },
      {
        heading: "Confirm a UPI payment sent by a student",
        steps: [
          "The student opens their bill link, pays by your UPI QR and types their UPI reference number (UTR).",
          "You see it in **Payments → UPI to check** and in the dashboard to-do list.",
          "Check your bank app for that UTR and amount.",
          "Tap **Confirm** if the money has come, or **Reject** and give a reason.",
        ],
      },
      {
        heading: "Cancel a receipt",
        steps: ["Open the receipt and tap **Cancel**.", "Type the reason and confirm. The receipt stays in records, marked cancelled."],
      },
    ],
    example: {
      title: "Example: oldest month first",
      text: "Rahul owes ₹6,000 for May and ₹6,000 for June. He pays ₹8,000. May is fully paid and ₹2,000 goes to June, so he still owes ₹4,000 for June. If he had paid ₹14,000, the extra ₹2,000 would become an **advance** and be used on his July bill automatically.",
    },
    good: [
      "Nothing counts as paid until a staff member confirms it.",
      "Extra money becomes an advance and is used on the next bill automatically.",
      "Receipt numbers run in order. A cancelled receipt keeps its number and shows the reason.",
    ],
    shots: [
      { file: "record-payment.png", caption: "Record a payment", frame: "phone" },
      { file: "upi-confirm.png", caption: "Payments page with UPI payments sent by students to check", frame: "laptop" },
    ],
    roles: [
      { role: "Owner / Partner", can: "Everything." },
      { role: "Hostel Manager", can: "Record, confirm and cancel payments." },
      { role: "Accountant", can: "Record, confirm and cancel payments." },
      { role: "Caretaker", can: "See bills and payments." },
    ],
    related: ["bills", "dues-reminders", "reports"],
    guides: ["record-a-payment", "confirm-a-upi-payment"],
  },

  // ───────────────────────── e) Dues & reminders
  {
    slug: "dues-reminders",
    name: "Dues & WhatsApp reminders",
    short: "See who owes, by how many days. Send reminders to many students from your own WhatsApp.",
    icon: "bell",
    group: "money-in",
    title: "Dues & WhatsApp reminders",
    description: "See dues grouped by days late and send ready-made reminders to many students one after another from your own WhatsApp — free, in Hindi or English.",
    what: [
      "See exactly who owes money and for how long, oldest first.",
      "Send reminders one by one, or to many students in a row. The message opens ready in your own WhatsApp, so it costs nothing.",
    ],
    how: [
      {
        heading: "See who owes",
        steps: [
          "Open **Dues**.",
          "Dues are grouped as **Not due yet**, **1–30**, **31–60**, **61–90** and **90+ days late**, oldest first.",
          "Tap a student to see their bills.",
        ],
      },
      {
        heading: "Remind one student",
        steps: [
          "Tap **Remind** next to the student.",
          "Choose **WhatsApp**, **SMS**, **Call** or **In person**.",
          "The reminder is logged with the date and your name.",
        ],
      },
      {
        heading: "Remind many students",
        steps: [
          "Go to **Dues → Remind many**.",
          "Pick who: **Past due**, **30+ days late**, or **Everyone who owes**.",
          "Keep **Skip people reminded recently** on, so nobody gets two messages.",
          "Tap **Start**. The first student's message opens in your WhatsApp, ready to send.",
          "Tap send, come back, and the next student's message opens. Repeat until done.",
        ],
      },
      {
        heading: "Change the reminder message",
        steps: [
          "Go to **Settings → Hostel → Reminder message**.",
          "Write your text in Hindi or English. Use {name}, {amount}, {due_date} and {link} — they are filled in for each student.",
          "Tap **Save**.",
        ],
      },
    ],
    example: {
      title: "Example message",
      text: "नमस्ते {name}, आपका हॉस्टल का बकाया {amount} है, जो {due_date} तक देना था। कृपया यहाँ भुगतान करें: {link}",
    },
    good: [
      "Free: messages go from **your own WhatsApp**. There is no paid message service.",
      "Messages are not sent automatically. You tap send for each one, so students see your number.",
      "Every reminder is logged, so the team knows who was reminded and when.",
      "**Remind many** is part of the Pro plan (and the free trial).",
    ],
    shots: [
      { file: "dues-ageing.png", caption: "Dues grouped by days late", frame: "laptop" },
      { file: "remind-many.png", caption: "Remind many: pick who to remind", frame: "phone" },
      { file: "reminder-template.png", caption: "Reminder message in Hindi", frame: "phone" },
    ],
    roles: [
      { role: "Owner / Partner", can: "Everything, including the reminder message." },
      { role: "Hostel Manager", can: "See dues and send reminders." },
      { role: "Accountant", can: "See dues and send reminders." },
      { role: "Caretaker", can: "Not by default." },
    ],
    related: ["bills", "payments", "dashboard"],
    guides: ["send-reminders-to-many-students"],
  },

  // ───────────────────────── l) Other income (money in)
  {
    slug: "other-income",
    name: "Other income",
    short: "Scrap, parking, laundry, vending, space rent, interest — numbered and counted in the P&L.",
    icon: "coins",
    group: "money-in",
    title: "Other income — scrap, parking, laundry and more",
    description: "Record income that isn't rent: scrap, parking, laundry, vending, space rent and interest. Each entry is numbered and counted in your profit & loss.",
    what: [
      "Money that doesn't come from students' bills still counts. Record it here so your profit is correct.",
    ],
    how: [
      {
        heading: "Add other income",
        steps: [
          "Go to **Other income → Add**.",
          "Pick the type: **Scrap**, **Parking**, **Laundry**, **Vending**, **Space rent**, **Interest** or **Other**.",
          "Enter the amount, date, payment mode and a short note.",
          "Tap **Save**. The entry gets a number.",
        ],
      },
      {
        heading: "Cancel an entry",
        steps: ["Open the entry and tap **Cancel**.", "Type the reason. The entry stays in records, marked cancelled."],
      },
    ],
    good: [
      "Other income is shown as its own line in the P&L.",
      "Entries are numbered in order. Cancelled entries keep their number and reason.",
    ],
    shots: [{ file: "other-income.png", caption: "Add other income", frame: "phone" }],
    roles: [
      { role: "Owner / Partner", can: "Everything." },
      { role: "Accountant", can: "Add and cancel other income." },
    ],
    related: ["reports", "payments", "expenses"],
    guides: ["read-the-pl"],
  },

  // ───────────────────────── f) Expenses
  {
    slug: "expenses",
    name: "Expenses with bill photo reading",
    short: "Snap the bill — amount, date and shop fill in. Approvals, duplicate warning, petty cash.",
    icon: "camera",
    group: "money-out",
    title: "Expenses & approvals with bill photo reading",
    description: "Add expenses with a bill photo — amount, date and shop are read for you. Duplicate warnings, approval limits, petty cash and staff repayments, with Excel export.",
    what: [
      "Every expense has a bill photo, a category and an approval. No more loose slips.",
      "**Bill reading** fills in the amount, date, bill number, shop and items from the photo. You just check them.",
    ],
    how: [
      {
        heading: "Add an expense",
        steps: [
          "Go to **Expenses → Add expense**.",
          "Tap **Take photo** to use the camera, or **Upload** for a photo or PDF.",
          "**Bill reading** fills in the amount, date, bill number, shop and items. Every filled box is marked **check it** — check each one.",
          "Choose the **Category**, **Sub-category** and **Vendor**.",
          "Choose **Paid from**: **Business account**, **Petty cash**, **Staff's own pocket** (to be repaid) or **Not paid yet**.",
          "Tap **Save**. The expense goes for approval.",
        ],
      },
      {
        heading: "Approve or reject",
        steps: [
          "Go to **Expenses → To approve**.",
          "Open the expense and look at the bill photo.",
          "Tap **Approve**, or **Reject** and type the reason.",
        ],
      },
      {
        heading: "Check bills (accountant)",
        steps: ["Open an approved expense.", "Compare the photo with the details.", "Tap **Mark checked**."],
      },
    ],
    good: [
      "Photos are made smaller before upload, so they use little mobile data.",
      "**Duplicate warning** if the same vendor and amount appear within ±3 days, or the same bill number or same photo is used again.",
      "Approval limit: a hostel manager approves up to **₹5,000**. Above that, the owner approves.",
      "Reject or cancel always needs a reason.",
      "Money paid from a staff member's own pocket shows in **Staff repayments** until it is repaid.",
      "Petty cash is kept per hostel, with a running balance.",
      "Choose an electricity, water, internet or gas category and a **Utility bill** box shows. Pick the connection and the period, and the bill is saved in **Utilities** too, with its due date and a reminder.",
      "Download any list as Excel.",
      "Bill reading is part of the Pro plan (and the free trial).",
    ],
    shots: [
      { file: "add-expense-photo.png", caption: "Add expense: bill photo, amount and type", frame: "phone" },
      { file: "bill-reading.png", caption: "A saved expense with bill number and approval", frame: "phone" },
      { file: "expense-approvals.png", caption: "Expenses list with approval status", frame: "laptop" },
    ],
    roles: [
      { role: "Owner / Partner", can: "Everything; approves any amount." },
      { role: "Hostel Manager", can: "Add expenses, approve up to ₹5,000, give petty cash." },
      { role: "Accountant", can: "Mark expenses checked." },
      { role: "Caretaker", can: "Add their own expenses." },
    ],
    related: ["registers", "maintenance", "reports", "building-rent"],
    guides: ["add-an-expense-with-a-bill-photo", "approve-or-reject-an-expense", "give-petty-cash"],
  },

  // ───────────────────────── g) Registers & utility bills
  {
    slug: "registers",
    name: "Registers & utility bills",
    short: "Purchases, milk and water tanker in an Excel-like grid. Utility bills with due-date alerts.",
    icon: "clipboard",
    group: "money-out",
    title: "Registers & utility bills — milk, water, purchases",
    description: "Keep purchases, milk and water tanker registers with a quick daily form or an Excel-like month grid, and track electricity, water, internet and gas bills with due alerts.",
    what: [
      "Your daily registers — purchases, milk, water tanker — in the app, not in a notebook.",
      "Utility bills with due dates, so you never miss one.",
    ],
    how: [
      {
        heading: "Milk or water tanker — daily",
        steps: [
          "Go to **Registers → Milk** (or **Water tanker**).",
          "Tap **Today** and enter the **Morning** and **Evening** quantity.",
          "Tap **Save**.",
        ],
      },
      {
        heading: "Milk or water tanker — whole month at once",
        steps: [
          "Open **Month grid**.",
          "Type like in Excel: use the arrow keys to move, or paste a column from Excel.",
          "Tap **Save**.",
          "At month end, tap **Make bill** to make the supplier's monthly bill in one tap.",
        ],
      },
      {
        heading: "Purchases register",
        steps: [
          "Go to **Registers → Purchases → Add**.",
          "Enter the items, quantity and rate.",
          "The register shows the **average rate** and **last rate** for each item.",
        ],
      },
      {
        heading: "Utility bills",
        steps: [
          "Go to **Registers → Utilities → Add connection** (electricity, water, internet or gas).",
          "Each month, open the connection and tap **Add bill**.",
          "Enter the bill period, units, amount and due date. Tap **Save**.",
        ],
      },
    ],
    good: [
      "Alerts: bill **due in 7 days**, **overdue**, and **bill not entered**.",
      "Every register can be downloaded as Excel.",
      "Paste from Excel works in the month grid, so you can move old records quickly.",
    ],
    shots: [
      { file: "milk-month-grid.png", caption: "Milk month grid that works like Excel", frame: "laptop" },
      { file: "utility-bills.png", caption: "Add an electricity, water, internet or gas connection", frame: "phone" },
      { file: "purchases-register.png", caption: "Purchases register with average and last rate", frame: "laptop" },
    ],
    roles: [
      { role: "Owner / Partner", can: "Everything." },
      { role: "Hostel Manager", can: "Enter registers and utility bills for their hostels." },
      { role: "Accountant", can: "See registers." },
    ],
    related: ["expenses", "food", "dashboard"],
    guides: ["enter-milk-for-the-whole-month", "add-a-utility-bill"],
  },

  // ───────────────────────── k) Building rent
  {
    slug: "building-rent",
    name: "Building rent & property costs",
    short: "Landlord agreement, yearly increase, renewal reminder and confidential rent posting. Owners only.",
    icon: "building",
    group: "money-out",
    title: "Building rent & property costs (owner only)",
    description: "Keep each hostel's building agreement, landlord rent, yearly increase and renewal reminder. Post rent as a confidential expense only owners see, and see cost per bed.",
    what: [
      "Keep the building agreement of each hostel in one place, with a reminder before it ends.",
      "Post the landlord's rent each month as a confidential expense that only owners can see.",
    ],
    how: [
      {
        heading: "Add the building agreement",
        steps: [
          "Go to **Property → Building agreement** and pick the hostel.",
          "Enter the landlord, rent (**Fixed** or **Per bed**), due day, start and end dates, yearly increase % and deposit.",
          "Choose who pays electricity, water and garbage.",
          "Upload the agreement file and tap **Save**.",
        ],
      },
      {
        heading: "Fixed costs",
        steps: ["Go to **Property → Fixed costs → Add**.", "Add property tax, society maintenance, insurance and similar costs."],
      },
      {
        heading: "Post rent each month",
        steps: ["Go to **Property → Post rent**.", "Check the amount for each hostel.", "Tap **Post rent**. It is saved as a confidential expense."],
      },
    ],
    example: {
      title: "Example: cost per bed",
      text: "Building rent is ₹1,20,000 a month for 60 beds — that is **₹2,000 per bed**. If 48 beds are occupied, the cost is **₹2,500 per occupied bed**.",
    },
    good: [
      "Renewal reminder **60 days** before the agreement ends.",
      "Only owners and partners see building rent and property costs.",
      "The app shows cost per bed and cost per occupied bed.",
    ],
    shots: [
      { file: "building-agreement.png", caption: "Add the building agreement", frame: "laptop" },
      { file: "post-rent.png", caption: "Building & rent: this month's costs", frame: "phone" },
    ],
    roles: [{ role: "Owner / Partner", can: "Everything. Nobody else can see this section." }],
    related: ["reports", "expenses", "dashboard"],
    guides: ["read-the-pl"],
  },

  // ───────────────────────── h) Maintenance
  {
    slug: "maintenance",
    name: "Maintenance tickets",
    short: "Raise a repair with photos, assign it, track it. The bed frees itself when it's fixed.",
    icon: "wrench",
    group: "rooms-students",
    title: "Maintenance tickets — repairs tracked to the end",
    description: "Raise repair tickets with room, priority and photos, assign them to staff, follow a timeline, add the repair cost as an expense or charge damage to a student.",
    what: [
      "Every repair is a ticket with photos, a person responsible and a \"fix by\" date. Nothing gets forgotten.",
    ],
    how: [
      {
        heading: "Raise a ticket",
        steps: [
          "Go to **Maintenance → New ticket**.",
          "Pick the room or bed, the category and the priority: **Low**, **Normal** or **Urgent**.",
          "Add photos and a short note.",
          "If the bed can't be used, turn on **Put bed under maintenance**.",
          "Tap **Save**.",
        ],
      },
      {
        heading: "Fix and close",
        steps: [
          "Tap **Assign** and choose a staff member.",
          "They tap **Start** when work begins, and **Mark fixed** when done, with a note and photo.",
          "Every change shows in the ticket's timeline.",
        ],
      },
      {
        heading: "Costs and damage",
        steps: [
          "Tap **Add repair cost** to save the cost as an expense.",
          "Tap **Charge to student** to add the damage to the student's next bill.",
        ],
      },
    ],
    good: [
      "A ticket counts as **late** after its \"fix by\" date: urgent 1 day, normal 3 days, low 7 days.",
      "A bed under maintenance becomes vacant by itself when the ticket is fixed.",
      "The timeline records every change and who made it.",
    ],
    shots: [
      { file: "ticket-new.png", caption: "Raise a maintenance ticket", frame: "phone" },
      { file: "ticket-timeline.png", caption: "Ticket page: start work, mark fixed, add notes", frame: "phone" },
    ],
    roles: [
      { role: "Owner / Partner", can: "Everything." },
      { role: "Hostel Manager", can: "Raise, assign, close, add cost, charge damage." },
      { role: "Caretaker", can: "Raise tickets and update ones given to them." },
      { role: "Accountant", can: "See tickets." },
    ],
    related: ["bed-map", "expenses", "bills"],
    guides: ["raise-and-close-a-maintenance-ticket"],
  },

  // ───────────────────────── i) Staff
  {
    slug: "staff",
    name: "Staff attendance & salary",
    short: "One-tap attendance, leave with replacements, and a salary run that does the maths.",
    icon: "users",
    group: "staff",
    title: "Staff attendance, leave & salary",
    description: "Mark staff attendance in one tap, record leave with replacement workers, and run salaries with deductions and advances. Staff don't need a login.",
    what: [
      "Keep all staff in the app — even those who never sign in, like the cook, guard or cleaner.",
      "Attendance takes one tap per person. At month end, the salary run does the maths for you.",
    ],
    how: [
      {
        heading: "Mark today's attendance",
        steps: [
          "Go to **Staff → Attendance**.",
          "Tap each person's status: **Present**, **Absent**, **Half day** or **Week off**.",
          "Tap **Everyone else present** to fill in the rest.",
          "Tap **Save**. See the whole month in **Month view**.",
        ],
      },
      {
        heading: "Record leave",
        steps: [
          "Go to **Staff → Leave → Add leave**.",
          "Pick the person, dates and **Paid** or **Unpaid**.",
          "Add a replacement worker and their cost, if any.",
          "The owner approves. The replacement cost becomes an expense.",
        ],
      },
      {
        heading: "Run salaries",
        steps: [
          "After the month ends, go to **Staff → Salary run** and pick the month.",
          "Check each person's line: days, deductions and advances taken back.",
          "Tap **Post salaries**. One expense is made for each person.",
        ],
      },
    ],
    example: {
      title: "Example: salary run",
      text: "Monthly salary ₹12,000 in a 30-day month (₹400 a day). 2 unpaid leave days and 1 half day = 2.5 days, so ₹1,000 is deducted. An advance of ₹2,000 is taken back. Salary to pay: **₹9,000**.",
    },
    good: [
      "Staff can be kept **without a login**. Only roles that need it sign in.",
      "Unpaid leave and absent days are deducted. Half days count as half.",
      "Record **Bonus**, **Overtime** and **Advance** payments.",
      "Track items given to staff (keys, phone) and when they are returned.",
    ],
    shots: [
      { file: "attendance-mark.png", caption: "Mark attendance with one tap per person", frame: "phone" },
      { file: "salary-run.png", caption: "Staff salary: make the month's salary list", frame: "laptop" },
      { file: "leave-replacement.png", caption: "Leave with a replacement worker", frame: "phone" },
    ],
    roles: [
      { role: "Owner / Partner", can: "Everything, including the salary run and leave approval." },
      { role: "Hostel Manager", can: "Mark attendance and record leave." },
    ],
    related: ["expenses", "reports", "dashboard"],
    guides: ["mark-attendance", "run-salaries", "add-an-employee-and-give-access"],
  },

  // ───────────────────────── j) Food
  {
    slug: "food",
    name: "Food: menu, special meals & tiffin",
    short: "Weekly menu, special meal costs, extra meals, and outside tiffin customers with bills. Add them from Excel.",
    icon: "utensils",
    group: "food",
    title: "Food — weekly menu, special meals & tiffin customers",
    description: "Plan the weekly mess menu, cost special meals, charge extra meals, and run outside tiffin customers with a daily sheet, monthly bills and dues.",
    what: [
      "Plan the mess menu, know what each special meal costs, and charge extra meals correctly.",
      "Run a tiffin service for outside customers with its own daily sheet, bills and dues.",
    ],
    how: [
      {
        heading: "Weekly menu",
        steps: [
          "Go to **Food → Weekly menu**.",
          "Fill the grid: Monday to Sunday × **Breakfast**, **Lunch**, **Evening snacks**, **Dinner**. Pick dishes from the **Dish list**.",
          "Tap **Save from date**. Old menus are kept.",
        ],
      },
      {
        heading: "Special and extra meals",
        steps: [
          "**Food → Special meals**: enter the date, items and total cost. The cost per student is shown.",
          "**Food → Extra meal**: pick a student (added to their bill) or a guest (paid now).",
        ],
      },
      {
        heading: "Tiffin customers from outside",
        steps: [
          "Go to **Food → Tiffin customers → Add customer**.",
          "Choose **Monthly rate** (skipped days taken off) or **Per tiffin**.",
          "Each day, use the **Tiffin sheet** and tap − / + for each customer.",
          "At month end, tap **Make bills for the month**, then **Send** by WhatsApp or SMS.",
          "Record payments as they come. Dues show per customer.",
        ],
      },
      {
        heading: "Add from Excel",
        steps: [
          "Go to **Food → Add from Excel**.",
          "Choose what to add: dishes, the weekly menu, tiffin customers or extra meals.",
          "Download the Excel template and fill it in. For the menu, one line per day with the dishes of each meal.",
          "Choose your file and tap **Check**, then add. New dishes in the menu are added to the dish list by themselves.",
        ],
      },
    ],
    good: [
      "Each customer has a calendar showing every tiffin taken or skipped.",
      "Tiffin income is a separate line in the P&L.",
      "Old menus are kept, so you can see what was served on any date.",
    ],
    shots: [
      { file: "weekly-menu.png", caption: "Weekly menu: choose dishes for each meal", frame: "laptop" },
      { file: "tiffin-sheet.png", caption: "Tiffin customers: today's tiffins and monthly bills", frame: "phone" },
      { file: "tiffin-bills.png", caption: "Add a tiffin customer", frame: "phone" },
    ],
    roles: [
      { role: "Owner / Partner", can: "Everything." },
      { role: "Hostel Manager", can: "Menu, special meals, extra meals, tiffin." },
      { role: "Caretaker", can: "See the menu." },
    ],
    related: ["bills", "registers", "reports"],
    guides: ["add-a-tiffin-customer-and-make-bills"],
  },

  // ───────────────────────── m) Reports
  {
    slug: "reports",
    name: "Reports, P&L & month close",
    short: "Real profit per hostel, business numbers, and a month close that locks the books.",
    icon: "chart",
    group: "reports",
    title: "Reports, profit & loss and month close",
    description: "See profit & loss per hostel or all hostels on a cash or accrual basis, occupancy and collection numbers, 12-month charts, and close each month to lock entries.",
    what: [
      "Know the real profit of each hostel, and of all hostels together.",
      "Close each month so its numbers can't change by mistake.",
    ],
    how: [
      {
        heading: "See profit & loss",
        steps: [
          "Go to **Reports → Profit & loss**.",
          "Pick one hostel or **All hostels**, and the period.",
          "Choose **Cash basis** (money received) or **Accrual basis** (money billed).",
          "Compare with **Previous period** or **Last year**. Tap **Excel** to download.",
        ],
      },
      {
        heading: "Business numbers",
        steps: [
          "Go to **Reports → Business numbers**.",
          "See occupancy, rent billed / collected / pending, collected %, pending rent by days late, revenue per bed, expense per student and food cost per student per day.",
        ],
      },
      {
        heading: "Close a month",
        steps: [
          "Go to **Reports → Month close** and pick the month.",
          "Check the summary and tap **Close month**.",
          "Download the **Excel** and **PDF** monthly summary.",
        ],
      },
    ],
    example: {
      title: "Cash or accrual?",
      text: "In May you billed ₹5,00,000 and received ₹4,20,000. On an **accrual basis**, May's income is ₹5,00,000. On a **cash basis**, it is ₹4,20,000.",
    },
    good: [
      "Once a month is closed, **only the owner** can change its entries.",
      "The dashboard shows this month's money and 12-month charts.",
      "P&L, business numbers and month close are part of the Pro plan (and the free trial).",
    ],
    shots: [
      { file: "profit-loss.png", caption: "Profit & loss, month by month", frame: "laptop" },
      { file: "business-numbers.png", caption: "Business numbers: occupancy and collection", frame: "laptop" },
      { file: "month-close.png", caption: "Month close", frame: "phone" },
    ],
    roles: [{ role: "Owner / Partner", can: "Everything. Other roles don't see P&L or month close by default." }],
    related: ["dashboard", "building-rent", "other-income", "expenses"],
    guides: ["read-the-pl", "close-a-month"],
  },

  // ───────────────────────── n) Dashboard
  {
    slug: "dashboard",
    name: "Dashboard & notifications",
    short: "A card per hostel, a to-do list for today, and alerts on your phone like any app.",
    icon: "dashboard",
    group: "reports",
    title: "Dashboard & notifications",
    description: "See a card per hostel with beds, occupancy and dues, a to-do list of bills, approvals, repairs and arrivals, and get alerts on your phone, in English or Hindi.",
    what: [
      "Open the app and see what needs your attention today, across all your hostels.",
    ],
    how: [
      {
        heading: "Use the dashboard",
        steps: [
          "Open the app. The **Dashboard** shows a card for each hostel: beds, occupied, vacant and dues.",
          "Look at the **To-do** list. Tap any item to go straight to it.",
          "Tap the **bell** to see notifications.",
        ],
      },
      {
        heading: "Get alerts on your phone",
        steps: [
          "Add Hostel Saathi to your home screen. On Android, Chrome offers to install it. On iPhone, tap **Share**, then **Add to Home Screen**.",
          "Open the app from the home screen and go to **My profile → Phone notifications**.",
          "Tap **Turn on for this device**, then **Send a test**. The test shows in a few seconds.",
        ],
      },
    ],
    good: [
      "To-do items: bills past due, expenses to approve, repairs, students arriving or leaving within 7 days, milk not entered, leave without a replacement, and UPI payments to check.",
      "Phone alerts come right after the save: expenses to approve, approval decisions, UPI payments sent by students, and more.",
      "Every morning you get a short summary of what to look at today.",
      "Alerts come in your own language — Hindi if you use the app in Hindi.",
      "Turn alerts on or off for each phone or computer, from **My profile**.",
      "Each alert is shown only to people with that right. A caretaker doesn't see expenses to approve.",
    ],
    shots: [
      { file: "dashboard.png", caption: "Dashboard with to-do list and this month's money", frame: "laptop" },
      { file: "notifications.png", caption: "Bell notifications", frame: "phone" },
    ],
    roles: [{ role: "Everyone who signs in", can: "Sees only their own hostels and the to-dos they have rights for." }],
    related: ["reports", "bed-map", "dues-reminders"],
    guides: ["turn-on-phone-notifications", "confirm-a-upi-payment", "approve-or-reject-an-expense"],
  },
];

export const featureBySlug = Object.fromEntries(FEATURES.map((f) => [f.slug, f]));

// The 8 highlights on the home page
export const HOME_HIGHLIGHTS = [
  { slug: "bed-map", name: "Bed map" },
  { slug: "students", name: "Check-in to check-out" },
  { slug: "bills", name: "Automatic bills" },
  { slug: "payments", name: "Payments & dues reminders" },
  { slug: "expenses", name: "Expenses with bill photo reading" },
  { slug: "maintenance", name: "Maintenance tickets" },
  { slug: "staff", name: "Staff attendance & salary" },
  { slug: "reports", name: "Reports & P&L" },
];
