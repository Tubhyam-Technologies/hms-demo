import Link from "next/link";
import { btn } from "@/lib/styles";
import { PageHero } from "@/components/ui";

export const metadata = {
  title: "Page not found",
  description: "This page doesn't exist. Go to the Hostel Saathi home page, features or guides.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" lead="Sorry, we couldn't find that page.">
        <div className="mt-8 flex flex-wrap gap-3">
          <Link className={btn("primary", "lg")} href="/">Go to home</Link>
          <Link className={btn("outline", "lg")} href="/guides/">Browse guides</Link>
          <Link className={btn("outline", "lg")} href="/features/">See features</Link>
        </div>
      </PageHero>
    </>
  );
}
