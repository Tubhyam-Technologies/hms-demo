"use client";
import { useEffect, useState } from "react";
import { Icon } from "@/lib/icons";
import { WhatsAppIcon } from "./WhatsAppIcon";

const SCREENS = [
  { file: "dashboard-phone.png", label: "Dashboard" },
  { file: "beds-free-soon.png", label: "Bed map" },
  { file: "check-in.png", label: "Check in" },
  { file: "bill-pdf.png", label: "Bill" },
  { file: "attendance-mark.png", label: "Attendance" },
];

// The app on a laptop (tablets and up) with a phone in front. The phone shows each screen once, then stops.
export default function HeroVisual() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      const next = (active + 1) % SCREENS.length;
      setActive(next);
      if (next === 0) setAuto(false);
    }, 3200);
    return () => clearTimeout(t);
  }, [active, auto]);

  const pick = (i) => { setActive(i); setAuto(false); };

  return (
    <div className="relative mx-auto w-full max-w-[640px]">
      <span aria-hidden="true" className="absolute inset-x-[8%] top-[10%] bottom-0 -z-10 rounded-full bg-brand/25 blur-3xl" />

      {/* laptop */}
      <div className="hidden sm:block sm:pl-14 lg:pl-16">
        <div className="rounded-[1.1rem] bg-slate-900 p-2 shadow-[0_40px_80px_-30px_rgb(15_23_42/.55)] ring-1 ring-slate-900/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/screenshots/dashboard.png" alt="App on a computer: dashboard" width={1280} height={800} fetchPriority="high" className="block aspect-[1280/800] w-full rounded-[.6rem] bg-white object-cover object-top" />
        </div>
        <div aria-hidden="true" className="mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-2xl bg-gradient-to-b from-slate-300 to-slate-400" />
      </div>

      {/* phone */}
      <div className="relative mx-auto w-[min(68vw,260px)] sm:absolute sm:bottom-[-8%] sm:left-0 sm:w-[30%] sm:min-w-[150px]">
        <button
          type="button"
          onClick={() => pick((active + 1) % SCREENS.length)}
          aria-label={`App screen: ${SCREENS[active].label}. Show the next screen`}
          className="block w-full animate-pop rounded-[2.4rem] bg-slate-900 p-2 shadow-[0_30px_60px_-20px_rgb(15_23_42/.6)] ring-1 ring-white/10 [animation-delay:.2s] sm:rounded-[1.8rem] sm:p-1.5"
        >
          <span className="relative block aspect-[360/780] overflow-hidden rounded-[1.95rem] bg-white sm:rounded-[1.4rem]">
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
                className={`absolute inset-0 size-full object-cover object-top transition duration-500 ease-out-soft ${i === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </span>
        </button>
      </div>

      {/* floating note, wide screens */}
      <div aria-hidden="true" className="absolute top-[8%] -right-2 hidden animate-float items-center gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-[0_18px_40px_-18px_rgb(15_23_42/.35)] backdrop-blur lg:flex">
        <span className="grid size-10 place-items-center rounded-xl bg-[#25d366] text-white"><WhatsAppIcon className="size-6" /></span>
        <span className="leading-tight"><strong className="block text-[.95rem]">Rent reminder ready</strong><span className="text-sm">Opens in your WhatsApp</span></span>
      </div>
      <div aria-hidden="true" className="absolute right-[6%] -bottom-6 hidden animate-float items-center gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-[0_18px_40px_-18px_rgb(15_23_42/.35)] backdrop-blur [animation-delay:-3s] lg:flex">
        <span className="grid size-10 place-items-center rounded-xl bg-green-100 text-good"><Icon name="checkCircle" className="size-5.5" /></span>
        <span className="leading-tight"><strong className="block text-[.95rem]">Bed 204-B checked in</strong><span className="text-sm">Rent starts today</span></span>
      </div>

      {/* which screen */}
      <div className="mt-5 flex items-center justify-center gap-2 sm:mt-14 lg:hidden" role="group" aria-label="Choose an app screen">
        {SCREENS.map((s, i) => (
          <button key={s.file} type="button" aria-pressed={i === active} onClick={() => pick(i)} className="group grid h-11 place-items-center px-0.5" title={s.label}>
            <span className={`block h-2 rounded-full transition-all duration-300 ${i === active ? "w-7 bg-brand" : "w-2 bg-slate-300 group-hover:bg-slate-400"}`} />
            <span className="sr-only">{s.label}</span>
          </button>
        ))}
        <span className="ml-1 text-sm font-semibold text-ink" aria-hidden="true">{SCREENS[active].label}</span>
      </div>
    </div>
  );
}
