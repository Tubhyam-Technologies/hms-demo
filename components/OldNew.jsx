"use client";
import { useState } from "react";
import { Icon } from "@/lib/icons";
import { seg, segBtn } from "@/lib/styles";

const ROWS = [
  { icon: "bed", topic: "Which bed is free?", old: "Look through the register, then walk upstairs to check.", now: "Open the bed map. Every bed shows its colour." },
  { icon: "bell", topic: "Who has not paid?", old: "Match the bank entries with an Excel sheet, then type the same WhatsApp message again and again.", now: "Dues are listed, oldest first. Each reminder opens ready to send." },
  { icon: "receipt", topic: "Where did the cash go?", old: "Loose slips in a drawer. Some are already lost.", now: "Every expense has a bill photo and an approval." },
  { icon: "chart", topic: "How much did this hostel earn?", old: "A guess at the end of the year.", now: "Profit and loss for each hostel, every month." },
];

export default function OldNew() {
  const [now, setNow] = useState(false);
  return (
    <div>
      <div className={seg} role="group" aria-label="Compare">
        <button type="button" className={segBtn} aria-pressed={!now} onClick={() => setNow(false)}>Register and Excel</button>
        <button type="button" className={segBtn} aria-pressed={now} onClick={() => setNow(true)}>With Hostel Saathi</button>
      </div>
      {/* Old: a ruled register page. New: a clean dark screen. */}
      <dl className={`relative mt-5 pr-6 pl-16 transition-all duration-500 ease-out-soft md:pr-10 md:pl-20 ${now ? "rounded-card bg-brand shadow-[0_24px_50px_-24px_rgb(37_99_235/.6)]" : "-rotate-1 rounded-md bg-[#fdf5d8] shadow-[0_18px_40px_-24px_rgb(80_60_10/.6)]"}`}>
        <span aria-hidden="true" className={`absolute inset-y-0 left-11 w-0.5 bg-[#e08f8f] transition-opacity duration-300 md:left-14 ${now ? "opacity-0" : ""}`} />
        {ROWS.map((r) => (
          <div key={r.topic} className={`relative border-b py-5 transition-colors duration-500 last:border-0 ${now ? "border-white/20" : "border-[#b9cfe8]"}`}>
            <Icon name={r.icon} className={`absolute top-6 -left-11 size-6 text-white transition duration-500 ease-out-soft md:-left-12 ${now ? "" : "scale-50 opacity-0"}`} />
            <dt className={`text-xl leading-snug font-semibold transition-colors duration-500 ${now ? "text-white" : "text-ink"}`}>{r.topic}</dt>
            <dd className="mt-1 grid *:col-start-1 *:row-start-1 *:transition *:duration-500 *:ease-out-soft">
              <span aria-hidden={now} className={`text-[#4f4a35] ${now ? "invisible -translate-y-2 opacity-0" : ""}`}>{r.old}</span>
              <span aria-hidden={!now} className={`text-white/85 ${now ? "" : "invisible translate-y-2 opacity-0"}`}>{r.now}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
