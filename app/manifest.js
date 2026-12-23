import site from "@/site.config";

export const dynamic = "force-static";

export default function manifest() {
  return {
    name: `${site.productName}: Hostel & PG management`,
    short_name: site.productName,
    description: "Hostel and PG management app: rooms, students, rent, dues, expenses, staff, food and profit.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f1ea",
    theme_color: "#f4f1ea",
    lang: "en-IN",
    icons: [
      { src: "/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
      { src: "/favicon.svg?v=2", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
