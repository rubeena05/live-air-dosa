const isGithubPages = process.env.GITHUB_PAGES === "true";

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
