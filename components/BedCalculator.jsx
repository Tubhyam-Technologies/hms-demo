"use client";
import { useState } from "react";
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
    <div className="calc">
      <div className="calc-in">
        <div className="field">
          <label htmlFor="c-beds">Beds in your hostel: <output htmlFor="c-beds">{beds}</output></label>
          <input id="c-beds" type="range" min={5} max={300} step={5} value={beds} onChange={(e) => setBeds(+e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="c-occ">Beds usually occupied: <output htmlFor="c-occ">{occupied}</output></label>
          <input id="c-occ" type="range" min={0} max={beds} step={1} value={occupied} onChange={(e) => setFilled(+e.target.value)} />
        </div>
        <div className="seg" role="group" aria-label="Pay for">
          {PERIODS.map((x, i) => (
            <button key={x.m} type="button" aria-pressed={i === p} onClick={() => setP(i)}>{x.m}</button>
          ))}
        </div>
      </div>
      <div className="calc-out" aria-live="polite">
        <p>You pay for</p>
        <p className="calc-num">{pay} <span>beds a month</span></p>
        <p>
          {occupied < 10
            ? "The minimum is 10 beds for each hostel."
            : beds > occupied
              ? `Your ${beds - occupied} empty ${beds - occupied === 1 ? "bed costs" : "beds cost"} nothing.`
              : "Every bed is full. Well done!"}{" "}
          {per.off ? `Paying for ${per.m} gives you ${per.off}% off.` : "Pay for 6 months to get 10% off."}
        </p>
        <a className="btn btn-wa" href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className="icon icon-sm" /> Ask the price for {pay} beds
        </a>
      </div>
    </div>
  );
}
