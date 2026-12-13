"use client";
import { useState } from "react";

const SCREENS = [
  { file: "dashboard-phone.png", label: "Dashboard" },
  { file: "beds-free-soon.png", label: "Bed map" },
  { file: "check-in.png", label: "Check in" },
  { file: "bill-pdf.png", label: "Bill" },
  { file: "attendance-mark.png", label: "Attendance" },
];

export default function HeroPhone() {
  const [active, setActive] = useState(0);
  return (
    <div className="hero-phone">
      <div className="shot-phone">
        <div className="shot-frame">
          <div className="shot-screen hero-screens">
            {SCREENS.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={s.file}
                src={`/screenshots/${s.file}`}
                alt={i === active ? `App screen: ${s.label}` : ""}
                aria-hidden={i !== active}
                data-on={i === active}
                width={360}
                height={780}
                decoding="async"
                fetchPriority={i === 0 ? "high" : "low"}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="hero-picks" role="group" aria-label="Choose an app screen">
        {SCREENS.map((s, i) => (
          <button key={s.file} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{s.label}</button>
        ))}
      </div>
    </div>
  );
}
