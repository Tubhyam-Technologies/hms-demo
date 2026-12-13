"use client";
import { useState } from "react";

export default function CopyButton({ value, what }) {
  const [label, setLabel] = useState("Copy");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setLabel("Copied");
    } catch {
      setLabel("Couldn't copy");
    }
    setTimeout(() => setLabel("Copy"), 2000);
  };
  return (
    <button type="button" className="btn btn-outline btn-sm" onClick={copy}>
      <span aria-live="polite">{label}</span><span className="sr-only"> {what}</span>
    </button>
  );
}
