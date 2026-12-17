"use client";
import { useState } from "react";
import { Icon } from "@/lib/icons";
import { BED, btn } from "@/lib/styles";
import { BED_STATUSES } from "@/content/bedStatuses";

// A small playable copy of the bed map. Sample data only; nothing is saved.
const START = [
  { id: "101-A", s: "occupied", who: "Rahul" }, { id: "101-B", s: "vacant" }, { id: "101-C", s: "leaving", who: "Imran" },
  { id: "102-A", s: "occupied", who: "Aman" }, { id: "102-B", s: "occupied", who: "Vikas" }, { id: "102-C", s: "reserved", who: "Karan" },
  { id: "103-A", s: "vacant" }, { id: "103-B", s: "maintenance" }, { id: "103-C", s: "occupied", who: "Deepak" },
  { id: "104-A", s: "occupied", who: "Suresh" }, { id: "104-B", s: "vacant" }, { id: "104-C", s: "blocked" },
];
const NEW_NAMES = ["Arjun", "Nikhil", "Joseph", "Rohit", "Sameer", "Manoj"];
const RENT = 6000;

const ACTIONS = {
  vacant: { label: "Check in a student", to: "occupied", done: (b) => `${b.who} is checked in to bed ${b.id}. Rent starts from today.` },
  occupied: { label: "Give notice", to: "leaving", done: (b) => `${b.who} has given notice. Bed ${b.id} now shows “leaving soon”.` },
  leaving: { label: "Check out", to: "vacant", done: (b) => `${b.who} has checked out. Bed ${b.id} is free again.` },
  reserved: { label: "Mark arrived", to: "occupied", done: (b) => `${b.who} has arrived in bed ${b.id}.` },
  maintenance: { label: "Mark fixed", to: "vacant", done: (b) => `The repair is done. Bed ${b.id} is free again.` },
  blocked: { label: "Unblock bed", to: "vacant", done: (b) => `Bed ${b.id} can be given to a student now.` },
};
const status = Object.fromEntries(BED_STATUSES.map((s) => [s.key, s]));

// wide: details beside the map (full-width sections); otherwise below it.
export default function BedDemo({ wide = false }) {
  const [beds, setBeds] = useState(START);
  const [sel, setSel] = useState("101-B");
  const [filter, setFilter] = useState(null);
  const [msg, setMsg] = useState("");
  const [n, setN] = useState(0);

  const bed = beds.find((b) => b.id === sel);
  const act = ACTIONS[bed.s];
  const count = (k) => beds.filter((b) => b.s === k).length;
  const staying = count("occupied") + count("leaving");
  const rooms = [...new Set(beds.map((b) => b.id.slice(0, 3)))];

  const run = () => {
    const who = bed.s === "vacant" ? NEW_NAMES[n % NEW_NAMES.length] : bed.who;
    if (bed.s === "vacant") setN(n + 1);
    setMsg(act.done({ ...bed, who }));
    setBeds(beds.map((b) => (b.id === sel ? { id: b.id, s: act.to, who: act.to === "vacant" ? undefined : who } : b)));
    setFilter(null);
  };
  const reset = () => { setBeds(START); setSel("101-B"); setFilter(null); setMsg(""); setN(0); };

  return (
    <div className={`grid overflow-clip rounded-card border border-line bg-mist ${wide ? "lg:grid-cols-[1fr_340px]" : ""}`}>
      <div className="min-w-0 p-5 md:p-8">
        <div className="mb-6 grid grid-cols-[1.2fr_1fr] gap-2 md:mb-7 md:flex md:flex-wrap" role="group" aria-label="Show only one status">
          {BED_STATUSES.map((s) => (
            <button
              key={s.key} type="button" aria-pressed={filter === s.key} onClick={() => setFilter(filter === s.key ? null : s.key)}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl px-2 py-1.5 text-left text-base leading-tight md:gap-2 md:px-3 font-semibold ring-1 transition duration-200 ring-inset hover:ring-2 active:scale-95 aria-pressed:text-white ${BED[s.key].tile} ${BED[s.key].on}`}
            >
              <Icon name={s.icon} className="size-4.5 shrink-0" /> {s.label} <span className="ml-auto tabular-nums md:ml-0">{count(s.key)}</span>
            </button>
          ))}
        </div>
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
          {rooms.map((r) => (
            <div key={r} role="group" aria-label={`Room ${r}`}>
              <p className="mb-2 font-semibold text-ink">Room {r}</p>
              <div className="grid grid-cols-3 gap-2">
                {beds.filter((b) => b.id.startsWith(r)).map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    className={`grid min-h-26 place-content-center justify-items-center gap-0.5 rounded-xl px-1 py-2 leading-tight ring-1 transition duration-300 ease-out-soft ring-inset hover:-translate-y-0.5 active:scale-95 aria-pressed:shadow-[0_10px_20px_-10px_rgb(13_21_54/.5)] aria-pressed:ring-[3px] aria-pressed:ring-current ${BED[b.s].tile} ${filter !== null && filter !== b.s ? "opacity-20" : ""}`}
                    aria-pressed={sel === b.id}
                    aria-label={`Bed ${b.id}, ${status[b.s].label}${b.who ? `, ${b.who}` : ""}`}
                    onClick={() => { setSel(b.id); setMsg(""); }}
                  >
                    <Icon key={b.s} name={status[b.s].icon} className="size-6 animate-pop" />
                    <span className="text-lg font-bold">{b.id.slice(4)}</span>
                    <span className="max-w-full text-[.95rem] [overflow-wrap:anywhere]">{b.who || (b.s === "maintenance" ? "Repair" : status[b.s].label)}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* On phones this first part sticks to the bottom of the screen, so a tap on any bed shows its result at once. */}
      <div className="contents lg:block lg:border-l lg:border-line lg:bg-white lg:p-8">
        <div className="sticky bottom-0 z-10 border-t border-line bg-white px-5 pt-4 pb-3 shadow-[0_-14px_24px_-18px_rgb(15_23_42/.3)] lg:static lg:border-0 lg:p-0 lg:shadow-none">
          <div key={bed.id + bed.s} className="flex animate-pop flex-wrap items-center gap-x-3 gap-y-1 lg:block">
            <h3 className="text-2xl tracking-tight lg:text-3xl">Bed {bed.id}</h3>
            <p className={`inline-flex items-center gap-2 rounded-lg px-2.5 py-0.5 font-semibold lg:mt-3 lg:px-3 lg:py-1 ${BED[bed.s].tile}`}><Icon name={status[bed.s].icon} className="size-4.5" /> {status[bed.s].label}</p>
            <dl className="mt-5 hidden gap-1.5 lg:grid">
              <div className="flex justify-between gap-3"><dt>Student</dt><dd className="font-semibold text-ink">{bed.who || "Nobody"}</dd></div>
              <div className="flex justify-between gap-3"><dt>Rent</dt><dd className="font-semibold text-ink">₹{RENT.toLocaleString("en-IN")} a month</dd></div>
            </dl>
          </div>
          {/* room on the right for the WhatsApp button */}
          <div className="max-lg:pr-17"><button type="button" className={`${btn("primary")} mt-3 w-full lg:mt-5`} onClick={run}>{act.label}</button></div>
          <p className="mt-2 min-h-[3em] pr-17 text-base leading-normal text-body lg:mt-4 lg:min-h-[3.2em] lg:pr-0 lg:text-[1.0938rem]" role="status">{msg || (bed.who ? `${bed.who} pays ₹${RENT.toLocaleString("en-IN")} a month.` : `Rent ₹${RENT.toLocaleString("en-IN")} a month.`)}</p>
        </div>
        <div className="-mt-px bg-white px-5 pb-5 lg:mt-2 lg:p-0">
          <p><strong className="tabular-nums">{staying} of {beds.length}</strong> beds have a student</p>
          <div className="my-2.5 h-2.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true"><span className="block h-full rounded-full bg-brand transition-[width] duration-500 ease-out-soft" style={{ width: `${(staying / beds.length) * 100}%` }} /></div>
          <p>Monthly rent: <strong className="tabular-nums">₹{(staying * RENT).toLocaleString("en-IN")}</strong></p>
          <button type="button" className="mt-3 min-h-11 font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand" onClick={reset}>Start again</button>
        </div>
      </div>
    </div>
  );
}
