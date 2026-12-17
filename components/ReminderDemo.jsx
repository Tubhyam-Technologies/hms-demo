"use client";
import { useState } from "react";
import { input, range, seg, segBtn } from "@/lib/styles";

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
    <div className="grid overflow-hidden rounded-card bg-white text-body shadow-[0_30px_60px_-30px_rgb(0_0_0/.6)] sm:grid-cols-[1fr_1.1fr]">
      <div className="grid content-center gap-5 p-6 md:p-8">
        <div>
          <label htmlFor="rd-name" className="mb-1.5 block font-semibold text-ink">Student&apos;s name</label>
          <input id="rd-name" className={input} value={name} maxLength={24} autoComplete="off" onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label htmlFor="rd-amt" className="block font-semibold text-ink">Amount due: <output htmlFor="rd-amt" className="text-brand tabular-nums">{money}</output></label>
          <input id="rd-amt" className={range} type="range" min={500} max={20000} step={500} value={amount} onChange={(e) => setAmount(+e.target.value)} aria-valuetext={money} />
        </div>
        <div className={`${seg} justify-self-start`} role="group" aria-label="Message language">
          <button type="button" className={segBtn} aria-pressed={lang === "hi"} onClick={() => setLang("hi")}>हिंदी</button>
          <button type="button" className={segBtn} aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button>
        </div>
      </div>
      <div className="bg-[#ece4d8] p-5 md:p-7">
        <p className="mb-4 font-semibold text-ink [overflow-wrap:anywhere]">To: {who}</p>
        <p key={lang} className="ml-auto min-h-[12.5em] max-w-[330px] animate-pop rounded-2xl rounded-tr-sm bg-[#d9fdd3] px-4 py-3 text-[#111b21] [overflow-wrap:anywhere]" lang={lang}>
          {text}
          <span className="mt-2.5 block text-[#0b5f86] underline">{lang === "hi" ? "बिल और UPI भुगतान का लिंक" : "Link to the bill and UPI payment"}</span>
        </p>
      </div>
    </div>
  );
}
