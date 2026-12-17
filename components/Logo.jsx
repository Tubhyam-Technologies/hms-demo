import Link from "next/link";
import site from "@/site.config";
import { Icon } from "@/lib/icons";

export function Logo({ light = false }) {
  return (
    <Link
      href="/"
      className={`group inline-flex min-h-11 items-center gap-2.5 text-[1.2rem] font-extrabold tracking-tight whitespace-nowrap ${light ? "text-white" : "text-ink"}`}
      aria-label={`${site.productName} home`}
    >
      {site.logoFile ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={site.logoFile} alt={site.productName} height="36" />
      ) : (
        <>
          <span className="grid size-9 place-items-center rounded-xl bg-brand text-white shadow-[0_6px_14px_-6px_rgb(37_99_235/.8)] transition-transform duration-300 group-hover:-rotate-6">
            <Icon name="bed" className="size-5" />
          </span>
          {site.productName}
        </>
      )}
    </Link>
  );
}
