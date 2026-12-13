import "@fontsource-variable/baloo-2";
import "./globals.css";
import "./interactive.css";
import site from "@/site.config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
  themeColor: "#123c8c",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
