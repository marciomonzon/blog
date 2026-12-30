
import type { NextConfig } from "next";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isUserOrOrgSite = repository?.endsWith(".github.io");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  ...(process.env.GITHUB_ACTIONS === "true" &&
  repository &&
  !isUserOrOrgSite
    ? { basePath: `/${repository}` }
    : {}),
};

export default nextConfig;
