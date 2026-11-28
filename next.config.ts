import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The image ships only the standalone server, not node_modules.
  output: "standalone",
};

export default nextConfig;
