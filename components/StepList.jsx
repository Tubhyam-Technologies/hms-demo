"use client";
import { useState } from "react";
import { Md } from "@/lib/md";

// Guide steps you can tick off while you work in the app.
export default function StepList({ steps }) {
  const [done, setDone] = useState(() => steps.map(() => false));
  const n = done.filter(Boolean).length;
  return (
    <>
      <div className="tick-head">
        <p aria-live="polite">{n === 0 ? "Tick each step as you do it." : n === steps.length ? "All steps done." : `${n} of ${steps.length} steps done`}</p>
        <div className="bd-bar" aria-hidden="true"><span style={{ width: `${(n / steps.length) * 100}%` }} /></div>
      </div>
      <ol className="tick-steps">
        {steps.map((s, i) => (
          <li key={i} data-done={done[i]}>
            <label>
              <input type="checkbox" checked={done[i]} onChange={() => setDone(done.map((d, j) => (j === i ? !d : d)))} />
              <span className="tick-num" aria-hidden="true">{i + 1}</span>
              <span><Md>{s}</Md></span>
            </label>
          </li>
        ))}
      </ol>
    </>
  );
}
