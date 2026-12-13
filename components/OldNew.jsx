"use client";
import { useState } from "react";
import { Icon } from "@/lib/icons";

const ROWS = [
  { icon: "bed", topic: "Which bed is free?", old: "Look through the register, then walk upstairs to check.", now: "Open the bed map. Every bed shows its colour." },
  { icon: "bell", topic: "Who has not paid?", old: "Match the bank entries with an Excel sheet, then type the same WhatsApp message again and again.", now: "Dues are listed, oldest first. Each reminder opens ready to send." },
  { icon: "receipt", topic: "Where did the cash go?", old: "Loose slips in a drawer. Some are already lost.", now: "Every expense has a bill photo and an approval." },
  { icon: "chart", topic: "How much did this hostel earn?", old: "A guess at the end of the year.", now: "Profit and loss for each hostel, every month." },
];

export default function OldNew() {
  const [now, setNow] = useState(false);
  return (
    <div className="on" data-now={now}>
      <div className="seg" role="group" aria-label="Compare">
        <button type="button" aria-pressed={!now} onClick={() => setNow(false)}>Register and Excel</button>
        <button type="button" aria-pressed={now} onClick={() => setNow(true)}>With Hostel Saathi</button>
      </div>
      <dl className="on-page">
        {ROWS.map((r) => (
          <div key={r.topic} className="on-row">
            <dt><Icon name={r.icon} /> {r.topic}</dt>
            <dd>
              <span data-show={!now} aria-hidden={now}>{r.old}</span>
              <span data-show={now} aria-hidden={!now}>{r.now}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
