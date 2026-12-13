/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static HTML in /out — free hosting anywhere
  trailingSlash: true, // clean URLs: /features/bed-map/
  images: { unoptimized: true },
};
export default nextConfig;
