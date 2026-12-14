"use client";
import { useEffect, useState } from "react";
import { isLit, Roof, windowCls } from "./Facade";

const BEDS = 96; // 24 × 4 windows on wide screens
const PHONE_BEDS = 60; // 10 × 6 on phones, behind the app screen
const RENT = 6000;
const start = Array.from({ length: BEDS }, (_, i) => isLit(i, 45));

// The hero's hostel. Lights come on as beds fill up, and the rent counts up with them.
export default function HeroBuilding() {
  const [on, setOn] = useState(start);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticks = 0;
    const t = setInterval(() => {
      if (++ticks > 34) return clearInterval(t);
      setOn((cur) => {
        const dark = cur.flatMap((v, i) => (v ? [] : [i]));
        if (dark.length < 8) return cur;
        const pick = dark[(ticks * 17) % dark.length];
        return cur.map((v, i) => (i === pick ? true : v));
      });
    }, 900);
    return () => clearInterval(t);
  }, []);

  const tap = (e) => {
    const i = e.target.dataset.i;
    if (i !== undefined) setOn((cur) => cur.map((v, j) => (j === +i ? !v : v)));
  };

  return (
    <div>
      <Roof />
      <div className="rounded-t-2xl bg-night-2 px-[3%] pt-5 max-sm:-mx-5 max-sm:rounded-none max-sm:px-5 md:pt-7">
        <div aria-hidden="true" onClick={tap} className="grid grid-cols-10 gap-x-2.5 gap-y-3.5 sm:grid-cols-12 sm:gap-x-2 sm:gap-y-3 md:grid-cols-24 md:gap-x-3.5 md:gap-y-4">
          {on.map((v, i) => <span key={i} data-i={i} className={`${windowCls(v)} cursor-pointer hover:bg-lamp/60 ${i >= PHONE_BEDS ? "max-md:hidden" : ""}`} />)}
        </div>
        <Totals on={on} className="hidden md:flex" />
        <Totals on={on.slice(0, PHONE_BEDS)} className="relative z-20 -mx-5 mt-5 grid grid-cols-2 bg-night-2 px-5 sm:mx-0 sm:mt-0 sm:px-0 md:hidden" />
      </div>
    </div>
  );
}

function Totals({ on, className }) {
  const filled = on.filter(Boolean).length;
  const big = "text-2xl text-white md:text-xl tabular-nums max-md:block max-md:leading-tight";
  return (
    <p className={`flex-wrap items-baseline gap-x-6 gap-y-2 py-5 text-base ${className}`}>
      <span><strong className={big}>{filled} of {on.length}</strong> beds filled</span>
      <span><strong className={big}>₹{(filled * RENT).toLocaleString("en-IN")}</strong> rent a month</span>
      <span className="max-md:col-span-2 max-md:pr-14">Sample hostel. Tap a window to fill or empty a bed.</span>
    </p>
  );
}
