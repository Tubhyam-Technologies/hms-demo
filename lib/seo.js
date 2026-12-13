import site from "@/site.config";

// Builds the per-page <title>, meta description, canonical and Open Graph tags.
export function pageMeta({ title, description, path, absoluteTitle = false }) {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.productName}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.productName,
      type: "website",
      locale: "en_IN",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${site.productName} — hostel management app` }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/og-image.png"] },
  };
}

export const waLink = (text) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
