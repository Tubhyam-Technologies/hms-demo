"use client";
import { useState } from "react";
import { Icon } from "@/lib/icons";

const FIELDS = [
  { name: "name", label: "Your name", required: true, autoComplete: "name" },
  { name: "hostel", label: "Hostel name", required: true, autoComplete: "organization" },
  { name: "city", label: "City", required: true, autoComplete: "address-level2" },
  { name: "beds", label: "Number of beds", required: false, type: "number", inputMode: "numeric" },
  { name: "mobile", label: "Mobile number", required: true, type: "tel", inputMode: "tel", autoComplete: "tel" },
];

export default function ContactForm({ whatsappNumber }) {
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const errs = {};
    for (const f of FIELDS) if (f.required && !String(data[f.name] || "").trim()) errs[f.name] = `Please enter ${f.label.toLowerCase()}.`;
    const digits = String(data.mobile || "").replace(/\D/g, "");
    if (data.mobile && (digits.length < 10 || digits.length > 13)) errs.mobile = "Please enter a valid 10-digit mobile number.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      e.currentTarget.querySelector(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    const text = [
      "Hi, I'd like a demo of Hostel Saathi.",
      `Name: ${data.name}`,
      `Hostel: ${data.hostel}`,
      `City: ${data.city}`,
      data.beds ? `Beds: ${data.beds}` : null,
      `Mobile: ${data.mobile}`,
      data.message ? `Message: ${data.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-describedby="form-help">
      <p id="form-help" className="muted mt-0">
        Fields marked <span className="req" aria-hidden="true">*</span><span className="sr-only">with a star</span> are needed.
        When you tap the button, WhatsApp opens with your details filled in — just tap send.
      </p>
      <div className="form form-2">
        {FIELDS.map((f) => (
          <div key={f.name} className="field">
            <label htmlFor={`f-${f.name}`}>
              {f.label} {f.required && <span className="req" aria-hidden="true">*</span>}
            </label>
            <input
              id={`f-${f.name}`}
              name={f.name}
              type={f.type || "text"}
              inputMode={f.inputMode}
              autoComplete={f.autoComplete}
              required={f.required}
              min={f.type === "number" ? 1 : undefined}
              aria-invalid={errors[f.name] ? "true" : undefined}
              aria-describedby={errors[f.name] ? `e-${f.name}` : undefined}
            />
            {errors[f.name] && <span id={`e-${f.name}`} className="field-error">{errors[f.name]}</span>}
          </div>
        ))}
      </div>
      <div className="field">
        <label htmlFor="f-message">Message (optional)</label>
        <textarea id="f-message" name="message" placeholder="For example: I run 2 hostels and want to see the bed map and bills." />
      </div>
      <button type="submit" className="btn btn-accent btn-lg">
        <Icon name="message" className="icon icon-sm" /> Send on WhatsApp
      </button>
      {sent && (
        <p className="form-status" role="status">
          WhatsApp has opened in a new tab with your details. Tap send there. If it didn&apos;t open, call or email us
          using the details on this page.
        </p>
      )}
    </form>
  );
}
