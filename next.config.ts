import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Allow Turbopack (default in Next 16) without errors
  turbopack: {},
  // Webpack configuration to exclude better-sqlite3 (native module)
  webpack: (config, { isServer }) => {
    // Exclude better-sqlite3 from bundling (it's a native module that doesn't work in serverless)
    if (isServer) {
      config.externals = config.externals || [];
      config.externals.push({
        "better-sqlite3": "commonjs better-sqlite3",
      });
    }
    return config;
  },
};

export default nextConfig;
