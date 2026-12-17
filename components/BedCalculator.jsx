"use client";
import { useState } from "react";
import { btn, range, seg, segBtn } from "@/lib/styles";
import { WhatsAppIcon } from "./WhatsAppIcon";

const PERIODS = [
  { m: "3 months", off: 0 },
  { m: "6 months", off: 10 },
  { m: "1 year", off: 20 },
];

export default function BedCalculator({ whatsappNumber }) {
  const [beds, setBeds] = useState(60);
  const [filled, setFilled] = useState(45);
  const [p, setP] = useState(1);
  const occupied = Math.min(filled, beds);
  const pay = Math.max(10, occupied);
  const per = PERIODS[p];
  const msg = `Hi, please share the Hostel Saathi price. My hostel has ${beds} beds and about ${occupied} are occupied. I want to pay for ${per.m}.`;
  return (
    <div className="rise grid overflow-hidden rounded-card border border-line bg-white shadow-[0_20px_50px_-30px_rgb(15_23_42/.3)] md:grid-cols-[1.15fr_1fr]">
      <div className="grid content-center gap-6 p-6 md:p-12">
        <div>
          <label htmlFor="c-beds" className="block text-xl font-semibold text-ink">Beds in your hostel: <output htmlFor="c-beds" className="text-brand tabular-nums">{beds}</output></label>
          <input id="c-beds" className={range} type="range" min={5} max={300} step={5} value={beds} onChange={(e) => setBeds(+e.target.value)} />
        </div>
        <div>
          <label htmlFor="c-occ" className="block text-xl font-semibold text-ink">Beds usually occupied: <output htmlFor="c-occ" className="text-brand tabular-nums">{occupied}</output></label>
          <input id="c-occ" className={range} type="range" min={0} max={beds} step={1} value={occupied} onChange={(e) => setFilled(+e.target.value)} />
        </div>
        <div className={`${seg} justify-self-start`} role="group" aria-label="Pay for">
          {PERIODS.map((x, i) => (
            <button key={x.m} type="button" className={`${segBtn} whitespace-nowrap`} aria-pressed={i === p} onClick={() => setP(i)}>{x.m}</button>
          ))}
        </div>
      </div>
      <div className="on-dark bg-brand bg-[radial-gradient(70%_80%_at_100%_0%,rgb(56_189_248/.4),transparent_60%)] p-6 text-white md:p-12" aria-live="polite">
        <p className="text-lg">You pay for</p>
        <p className="mt-1 text-[clamp(5rem,14vw,8.5rem)] leading-[.95] font-bold tracking-tighter tabular-nums">{pay}</p>
        <p className="text-2xl font-semibold">beds a month</p>
        <p className="mt-4 mb-6 min-h-[3.2em]">
          {occupied < 10
            ? "The minimum is 10 beds for each hostel."
            : beds > occupied
              ? `Your ${beds - occupied} empty ${beds - occupied === 1 ? "bed costs" : "beds cost"} nothing.`
              : "Every bed is full. Well done!"}{" "}
          {per.off ? `Paying for ${per.m} gives you ${per.off}% off.` : "Pay for 6 months to get 10% off."}
        </p>
        <a className={btn("white")} href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className="size-5" /> Ask the price for {pay} beds
        </a>
      </div>
    </div>
  );
}
