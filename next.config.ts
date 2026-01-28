import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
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
