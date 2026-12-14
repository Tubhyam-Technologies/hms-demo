import Link from "next/link";
import site from "@/site.config";
import { Icon } from "@/lib/icons";

/** onBlue: white logo while the header is blue (phones and tablets). */
export function Logo({ onBlue = false }) {
  return (
    <Link href="/" className={`group inline-flex min-h-11 items-center gap-2.5 text-[1.35rem] font-bold tracking-tight whitespace-nowrap ${onBlue ? "text-white lg:text-ink" : "text-ink"}`} aria-label={`${site.productName} home`}>
      {site.logoFile ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={site.logoFile} alt={site.productName} height="36" />
      ) : (
        <>
          <span className={`grid size-10 place-items-center rounded-xl transition-colors duration-300 group-hover:bg-lamp group-hover:text-ink ${onBlue ? "bg-white text-brand lg:bg-brand lg:text-white" : "bg-brand text-white"}`}><Icon name="bed" className="size-6" /></span>
          {site.productName}
        </>
      )}
    </Link>
  );
}
