import site from "@/site.config";

const base = site.siteUrl.replace(/\/$/, "");
export const absUrl = (path = "/") => base + path;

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
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${site.productName}: hostel and PG management app` }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/og-image.png"] },
  };
}

export const waLink = (text) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// ───────── Structured data (schema.org JSON-LD) that search engines read ─────────
export const ORG_ID = `${site.companySite.replace(/\/$/, "")}/#organization`;

export const organizationLd = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: site.companyName,
  url: site.companySite,
  logo: absUrl("/logo.png"),
  email: site.email,
  contactPoint: [{ "@type": "ContactPoint", telephone: site.phoneTel, contactType: "sales", areaServed: "IN", availableLanguage: ["English", "Hindi"] }],
};

export const websiteLd = {
  "@type": "WebSite",
  "@id": absUrl("/#website"),
  url: absUrl("/"),
  name: site.productName,
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
};

export const softwareLd = {
  "@type": "SoftwareApplication",
  "@id": absUrl("/#app"),
  name: site.productName,
  url: absUrl("/"),
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Hostel and PG management",
  operatingSystem: "Web browser (Android, iPhone, Windows, Mac)",
  inLanguage: ["en", "hi"],
  description:
    "Hostel and PG management app for India: bed map, student check-in and check-out, automatic monthly bills, payments, WhatsApp dues reminders, expenses, staff attendance and salary, food and tiffin, and profit and loss reports.",
  image: absUrl("/og-image.png"),
  screenshot: absUrl("/screenshots/dashboard.png"),
  featureList: ["Bed map", "Check-in and check-out", "Automatic bills", "Payments and receipts", "WhatsApp dues reminders", "Expenses with bill photo reading", "Staff attendance and salary", "Food menu and tiffin", "Profit and loss reports", "English and Hindi"],
  publisher: { "@id": ORG_ID },
};

/** crumbs: [{ label, href? }] — the last one is the current page. */
export const breadcrumbLd = (crumbs) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ label: "Home", href: "/" }, ...crumbs].map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.label,
    ...(c.href ? { item: absUrl(c.href) } : {}),
  })),
});

export function JsonLd({ data }) {
  const json = { "@context": "https://schema.org", ...(Array.isArray(data) ? { "@graph": data } : data) };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, "\\u003c") }} />;
}
