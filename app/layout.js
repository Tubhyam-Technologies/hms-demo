import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import site from "@/site.config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { WhatsAppFloat } from "@/components/ui";

export const metadata = {
  metadataBase: new URL(site.siteUrl),
  title: { default: `${site.productName} — Hostel & PG management app`, template: `%s | ${site.productName}` },
  description:
    "Run every hostel from your phone: rooms, students, rent, dues, expenses, staff, food and profit in one simple app, in English or Hindi.",
  icons: { icon: "/favicon.svg" },
  openGraph: { siteName: site.productName, locale: "en_IN", type: "website", images: ["/og-image.png"] },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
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
      </body>
    </html>
  );
}
