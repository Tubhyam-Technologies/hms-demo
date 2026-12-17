"use client";
import { useState } from "react";
import { btn } from "@/lib/styles";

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
    <button type="button" className={btn("outline", "sm")} onClick={copy}>
      <span aria-live="polite">{label}</span><span className="sr-only"> {what}</span>
    </button>
  );
}
