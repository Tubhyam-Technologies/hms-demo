"use client";
import { useState } from "react";
import { Icon } from "@/lib/icons";
import { Md } from "@/lib/md";

// Guide steps you can tick off while you work in the app.
export default function StepList({ steps }) {
  const [done, setDone] = useState(() => steps.map(() => false));
  const n = done.filter(Boolean).length;
  return (
    <>
      <div className="sticky top-16 z-10 bg-white py-3">
        <p aria-live="polite" className="font-semibold text-ink">{n === 0 ? "Tick each step as you do it." : n === steps.length ? "All steps done." : `${n} of ${steps.length} steps done`}</p>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true"><span className="block h-full rounded-full bg-brand transition-[width] duration-500 ease-out-soft" style={{ width: `${(n / steps.length) * 100}%` }} /></div>
      </div>
      <ol className="mt-3 grid gap-2.5">
        {steps.map((s, i) => (
          <li key={i}>
            <label className={`relative flex items-start gap-4 rounded-2xl p-4 transition duration-300 ease-out-soft hover:bg-brand-soft ${done[i] ? "bg-green-50" : "border border-line bg-white"}`}>
              <input type="checkbox" className="peer absolute size-10 opacity-0" checked={done[i]} onChange={() => setDone(done.map((d, j) => (j === i ? !d : d)))} />
              <span aria-hidden="true" className={`grid size-10 shrink-0 place-items-center rounded-xl text-lg font-bold transition duration-300 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand ${done[i] ? "bg-good text-white" : "bg-brand-soft text-brand"}`}>
                {done[i] ? <Icon name="check" className="size-6 animate-pop" /> : i + 1}
              </span>
              <span className="min-w-0 pt-1.5"><Md>{s}</Md></span>
            </label>
          </li>
        ))}
      </ol>
    </>
  );
}
