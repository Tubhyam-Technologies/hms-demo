"use client";
import { useState } from "react";
import { Icon } from "@/lib/icons";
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

export default function BedDemo() {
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
    <div className="bd">
      <div className="bd-map">
        <div className="bd-filters" role="group" aria-label="Show only one status">
          {BED_STATUSES.map((s) => (
            <button key={s.key} type="button" aria-pressed={filter === s.key} className={`bd-filter bd-${s.key}`} onClick={() => setFilter(filter === s.key ? null : s.key)}>
              <Icon name={s.icon} className="icon icon-sm" /> {s.label} <b>{count(s.key)}</b>
            </button>
          ))}
        </div>
        <div className="bd-rooms">
          {rooms.map((r) => (
            <div key={r} className="bd-room" role="group" aria-label={`Room ${r}`}>
              <span className="bd-room-name">Room {r}</span>
              <div className="bd-beds">
                {beds.filter((b) => b.id.startsWith(r)).map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    className={`bd-bed bd-${b.s}`}
                    data-dim={filter !== null && filter !== b.s}
                    aria-pressed={sel === b.id}
                    aria-label={`Bed ${b.id}, ${status[b.s].label}${b.who ? `, ${b.who}` : ""}`}
                    onClick={() => { setSel(b.id); setMsg(""); }}
                  >
                    <Icon name={status[b.s].icon} />
                    <b>{b.id.slice(4)}</b>
                    <small>{b.who || (b.s === "maintenance" ? "Repair" : status[b.s].label)}</small>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bd-side">
        <h3>Bed {bed.id}</h3>
        <p className={`bd-tag bd-${bed.s}`}><Icon name={status[bed.s].icon} className="icon icon-sm" /> {status[bed.s].label}</p>
        <dl>
          <div><dt>Student</dt><dd>{bed.who || "Nobody"}</dd></div>
          <div><dt>Rent</dt><dd>₹{RENT.toLocaleString("en-IN")} a month</dd></div>
        </dl>
        <button type="button" className="btn btn-accent btn-block" onClick={run}>{act.label}</button>
        <p className="bd-msg" role="status">{msg}</p>
        <div className="bd-total">
          <p><strong>{staying} of {beds.length}</strong> beds have a student</p>
          <div className="bd-bar" aria-hidden="true"><span style={{ width: `${(staying / beds.length) * 100}%` }} /></div>
          <p>Monthly rent: <strong>₹{(staying * RENT).toLocaleString("en-IN")}</strong></p>
        </div>
        <button type="button" className="link-btn" onClick={reset}>Start again</button>
      </div>
    </div>
  );
}
