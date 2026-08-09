import type { NextConfig } from "next";

const requestedBasePath = process.env.SITE_BASE_PATH?.trim();
const basePath = requestedBasePath
  ? `/${requestedBasePath.replace(/^\/+|\/+$/g, "")}`
  : "";

const nextConfig: NextConfig = {
  basePath,
};

export default nextConfig;
