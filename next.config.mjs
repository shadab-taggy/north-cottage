const isStatic = process.env.NEXT_PUBLIC_STATIC === "1";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** @type {import('next').NextConfig} */
const nextConfig = isStatic
  ? { output: "export", basePath: base, assetPrefix: base || undefined, trailingSlash: true, images: { unoptimized: true } }
  : {};
export default nextConfig;
