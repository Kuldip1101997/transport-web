/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  trailingSlash: true,
  images: {
    unoptimized: true,
    domains: ["**"],
    loader: "imgix",
    path: "",
  },
  basePath: "",
  exportPathMap: async function (
    _defaultPathMap,
    { dev, dir, outDir, distDir, buildId }
  ) {
    return {
      "/": { page: "/home" },
      "/home": { page: "/home" },
      // "/home#services": { page: "/home#services" },
      // "/home#about": { page: "/home#about" },
      "/contact": { page: "/contact" },
    };
  },
};

module.exports = nextConfig;
