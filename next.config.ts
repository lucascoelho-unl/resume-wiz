import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['@mastra/duckdb', 'duckdb', '@mastra/libsql', 'libsql'],
};

export default nextConfig;
