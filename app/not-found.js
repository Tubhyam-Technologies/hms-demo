import Link from "next/link";
import { PageHero } from "@/components/ui";

export const metadata = {
  title: "Page not found",
  description: "This page doesn't exist. Go to the Hostel Saathi home page, features or guides.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" lead="Sorry, we couldn't find that page." />
      <div className="container section">
        <div className="btn-row mt-0">
          <Link className="btn btn-accent" href="/">Go to home</Link>
          <Link className="btn btn-outline" href="/guides/">Browse guides</Link>
          <Link className="btn btn-outline" href="/features/">See features</Link>
        </div>
      </div>
    </>
  );
}
