// Only apply GitHub Pages basePath on production builds (not `next dev`)
const isGithubPages =
  process.env.GITHUB_PAGES === "true" &&
  process.env.NODE_ENV === "production";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  ...(isGithubPages
    ? {
        basePath: "/live-air-dosa",
        assetPrefix: "/live-air-dosa/",
      }
    : {}),
};

export default nextConfig;
