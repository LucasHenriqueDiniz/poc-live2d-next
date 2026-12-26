import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Two models of the first version that left with their files.
  redirects: async () =>
    ["/shizuku", "/hiyori_free_en"].map((source) => ({ source, destination: "/hiyori", permanent: false })),
};

export default nextConfig;
