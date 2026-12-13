import Link from "next/link";
import site from "@/site.config";
import { Icon } from "@/lib/icons";

export function Logo({ light = false }) {
  return (
    <Link href="/" className={`logo${light ? " logo-light" : ""}`} aria-label={`${site.productName} home`}>
      {site.logoFile ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={site.logoFile} alt={site.productName} height="36" />
      ) : (
        <>
          <span className="logo-mark"><Icon name="bed" /></span>
          <span className="logo-text">{site.productName}</span>
        </>
      )}
    </Link>
  );
}
