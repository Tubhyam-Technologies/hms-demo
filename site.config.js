// ─────────────────────────────────────────────────────────────
//  Hostel Saathi website — ALL fill-ins live in this one file.
//  Change a value, run `npm run build`, and every page updates.
// ─────────────────────────────────────────────────────────────
const site = {
  // Product name (used in titles, header logo, footer)
  productName: "Hostel Saathi",

  // Your company (shown in "← COMPANY" link, footer and ©)
  companyName: "COMPANY NAME",

  // "Back to company site" link
  companySite: "https://company-site.com",

  // "Sign in" button → the web app
  appUrl: "https://app-link.com",

  // Contact details
  phoneDisplay: "+91 95164 67095", // shown as text
  phoneTel: "+919516467095", // used in tel: links
  whatsappNumber: "919516467095", // used in wa.me links (country code + number, digits only)
  email: "kharepiyushpk@gmail.com",

  // Public address of THIS help site (used for sitemap.xml, canonical and Open Graph links).
  // Leave it "" on Vercel: the project's own address (or your custom domain) is used automatically.
  // To force one address, write it here, e.g. "https://help.yourcompany.com"
  siteUrl: "",

  // Logo: leave empty to use the text logo with a bed icon.
  // To use an image, put it in /public (e.g. /public/logo.svg) and write "/logo.svg" here.
  logoFile: "",
};

// Vercel gives the live address (custom domain first, else *.vercel.app) while it builds.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
site.siteUrl = site.siteUrl || (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000");

module.exports = site;
