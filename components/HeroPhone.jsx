"use client";
import { useEffect, useState } from "react";

const SCREENS = [
  { file: "dashboard-phone.png", label: "Dashboard" },
  { file: "beds-free-soon.png", label: "Bed map" },
  { file: "check-in.png", label: "Check in" },
  { file: "bill-pdf.png", label: "Bill" },
  { file: "attendance-mark.png", label: "Attendance" },
];

export default function HeroPhone() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  // Shows each screen once, then stops. Choosing a screen also stops it.
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      const next = (active + 1) % SCREENS.length;
      setActive(next);
      if (next === 0) setAuto(false);
    }, 3200);
    return () => clearTimeout(t);
  }, [active, auto]);

  return (
    <div className="flex flex-col-reverse items-center gap-5 lg:flex-row-reverse lg:items-start lg:justify-start">
      <div className="w-[232px] shrink-0 animate-pop rounded-[2.4rem] bg-[#05081c] p-2.5 shadow-[0_40px_70px_-20px_rgb(0_0_0/.8)] ring-1 ring-white/20 [animation-delay:.2s] lg:w-[296px]">
        <div className="relative aspect-[360/780] overflow-hidden rounded-[1.8rem] bg-white">
          {SCREENS.map((s, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={s.file}
              src={`/screenshots/${s.file}`}
              alt={i === active ? `App screen: ${s.label}` : ""}
              aria-hidden={i !== active}
              width={360}
              height={780}
              decoding="async"
              fetchPriority={i === 0 ? "high" : "low"}
              className={`absolute inset-0 size-full object-cover object-top transition duration-500 ease-out-soft ${i === active ? "translate-x-0 opacity-100" : i < active ? "-translate-x-8 opacity-0" : "translate-x-8 opacity-0"}`}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-1.5 lg:flex-col lg:items-end lg:pt-6" role="group" aria-label="Choose an app screen">
        {SCREENS.map((s, i) => (
          <button
            key={s.file}
            type="button"
            aria-pressed={i === active}
            onClick={() => { setActive(i); setAuto(false); }}
            className="min-h-11 rounded-xl px-3.5 py-2 font-semibold text-night-text transition duration-200 hover:bg-white/10 hover:text-white aria-pressed:bg-white aria-pressed:text-ink"
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
