"use client";
import { useState } from "react";

const DUE = { en: "5 December", hi: "5 दिसंबर" };

export default function ReminderDemo() {
  const [name, setName] = useState("Rahul");
  const [amount, setAmount] = useState(6500);
  const [lang, setLang] = useState("hi");
  const who = name.trim() || "Rahul";
  const money = `₹${amount.toLocaleString("en-IN")}`;
  const text =
    lang === "hi"
      ? `नमस्ते ${who}, सनराइज़ हॉस्टल की ओर से याद दिलाना है: आपका ${money} बाकी है (देय तारीख़ ${DUE.hi})। कृपया जल्द से जल्द भुगतान करें।`
      : `Hello ${who}, a reminder from Sunrise Hostel: ${money} is due (due date ${DUE.en}). Please pay as soon as you can.`;
  return (
    <div className="rd">
      <div className="rd-controls">
        <div className="field">
          <label htmlFor="rd-name">Student&apos;s name</label>
          <input id="rd-name" value={name} maxLength={24} autoComplete="off" onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="rd-amt">Amount due: <output htmlFor="rd-amt">{money}</output></label>
          <input id="rd-amt" type="range" min={500} max={20000} step={500} value={amount} onChange={(e) => setAmount(+e.target.value)} aria-valuetext={money} />
        </div>
        <div className="seg" role="group" aria-label="Message language">
          <button type="button" aria-pressed={lang === "hi"} onClick={() => setLang("hi")}>हिंदी</button>
          <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button>
        </div>
      </div>
      <div className="rd-chat">
        <p className="rd-to">To: {who}</p>
        <p className="rd-bubble" lang={lang}>
          {text}
          <span className="rd-link">{lang === "hi" ? "बिल और UPI भुगतान का लिंक" : "Link to the bill and UPI payment"}</span>
        </p>
      </div>
    </div>
  );
}
