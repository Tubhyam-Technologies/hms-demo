/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static HTML in /out — served by Vercel as plain files (see vercel.json)
  trailingSlash: true, // clean URLs: /features/bed-map/
  images: { unoptimized: true },
};
export default nextConfig;
