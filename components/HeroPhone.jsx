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
    <div className="lg:flex lg:flex-row-reverse lg:items-start lg:justify-start lg:gap-5">
      <button
        type="button"
        aria-label={`App screen: ${SCREENS[active].label}. Show the next screen`}
        onClick={() => { setActive((active + 1) % SCREENS.length); setAuto(false); }}
        className="mx-auto block w-[64%] max-w-[270px] shrink-0 animate-pop rounded-[2.2rem] bg-ink p-2 shadow-[0_24px_60px_-12px_rgb(8_16_70/.75)] ring-1 ring-white/20 [animation-delay:.2s] sm:w-full sm:max-w-none sm:p-2.5 lg:w-[296px] lg:rounded-[2.4rem]"
      >
        <span className="relative block aspect-[360/780] overflow-hidden rounded-[1.75rem] bg-white lg:rounded-[1.8rem]">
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
        </span>
      </button>
      <div className="hidden gap-1.5 lg:flex lg:flex-col lg:items-end lg:pt-6" role="group" aria-label="Choose an app screen">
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
