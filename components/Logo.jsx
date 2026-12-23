import Link from "next/link";
import site from "@/site.config";

// Hostel Saathi mark (same drawing as the company site): a roof over two walls, with an
// orange bed between them. Roof and walls take the text colour; the bed is the accent orange.
export function HostelSaathiMark({ className = "size-10" }) {
  return (
    <svg className={className} viewBox="669 88 221 221" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M678 168L776 113H783L881 168L865 196L779.5 146.5L694 196Z" />
      <rect x="714" y="205" width="33" height="79" fill="currentColor" />
      <rect x="813" y="205" width="33" height="79" fill="currentColor" />
      <rect x="756" y="230" width="48" height="30" fill="var(--color-accent)" />
    </svg>
  );
}

// Tubhyam Technologies mark: the letter त with an orange dot.
export function TubhyamMark({ className = "size-8" }) {
  return (
    <svg className={className} viewBox="140 62 241 241" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M145 73H376V116H317V290H274V188H249A38 38 0 0 0 211 226H169A80 80 0 0 1 249 146H274V116H145Z" />
      <circle cx="190" cy="262" r="28.5" fill="var(--color-accent)" />
    </svg>
  );
}

export function Logo({ light = false }) {
  return (
    <Link
      href="/"
      className={`group inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap ${light ? "text-[#f4f1ea]" : "text-ink"}`}
      aria-label={`${site.productName} by Tubhyam, home`}
    >
      {site.logoFile ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={site.logoFile} alt={site.productName} height="36" />
      ) : (
        <>
          <HostelSaathiMark className="size-10 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.2rem] font-bold tracking-tight">{site.productName}</span>
            <span className={`mt-1 font-mono text-[.6rem] font-medium tracking-[.3em] ${light ? "text-[#a8a293]" : "text-body"}`}>BY TUBHYAM</span>
          </span>
        </>
      )}
    </Link>
  );
}
