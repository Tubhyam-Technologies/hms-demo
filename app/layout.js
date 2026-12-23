import "@fontsource-variable/inter";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./globals.css";
import site from "@/site.config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { WhatsAppFloat } from "@/components/ui";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";

export const metadata = {
  metadataBase: new URL(site.siteUrl),
  title: { default: `${site.productName}: Hostel & PG management app`, template: `%s | ${site.productName}` },
  description:
    "Run every hostel from your phone: rooms, students, rent, dues, expenses, staff, food and profit in one simple app, in English or Hindi.",
  applicationName: site.productName,
  authors: [{ name: site.companyName, url: site.companySite }],
  creator: site.companyName,
  publisher: site.companyName,
  category: "business",
  keywords: [
    "hostel management software", "hostel management app", "PG management app", "PG management software",
    "hostel billing software", "hostel rent collection app", "bed management", "boys hostel", "girls hostel",
    "paying guest software India", "hostel app in Hindi", "Hostel Saathi",
  ],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false, email: false, address: false },
  // ?v= makes browsers fetch the new icon after it changes (they keep favicons for a long time).
  icons: { icon: [{ url: "/favicon.svg?v=2", type: "image/svg+xml" }, { url: "/icon-192.png?v=2", sizes: "192x192", type: "image/png" }], apple: "/apple-touch-icon.png?v=2" },
  openGraph: { siteName: site.productName, locale: "en_IN", type: "website", images: ["/og-image.png"] },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f1ea",
};

export default function RootLayout({ children }) {
  return (
    // data-scroll-behavior: Next.js turns smooth scrolling off while it changes page
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        <ScrollToTop />
        <Header />
        <main id="main" tabIndex={-1} className="">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <JsonLd data={[organizationLd, websiteLd]} />
      </body>
    </html>
  );
}
