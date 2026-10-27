import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build every page as static HTML into ./out so Cloudflare can serve it as
  // free static assets. No server code runs on page views.
  output: "export",
};

export default nextConfig;
