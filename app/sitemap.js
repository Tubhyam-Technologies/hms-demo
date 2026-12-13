import site from "@/site.config";
import { FEATURES } from "@/content/features";
import { GUIDES } from "@/content/guides";

export const dynamic = "force-static";

export default function sitemap() {
  const base = site.siteUrl.replace(/\/$/, "");
  const paths = [
    "/",
    "/features/",
    ...FEATURES.map((f) => `/features/${f.slug}/`),
    "/roles/",
    "/getting-started/",
    "/guides/",
    ...GUIDES.map((g) => `/guides/${g.slug}/`),
    "/pricing/",
    "/security/",
    "/faq/",
    "/contact/",
  ];
  const now = new Date();
  return paths.map((p) => ({
    url: base + p,
    lastModified: now,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : p.split("/").length > 3 ? 0.6 : 0.8,
  }));
}
