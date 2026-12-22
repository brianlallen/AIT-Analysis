import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: false },
      { source: "/comparison.html", destination: "/comparison", permanent: false },
    ];
  },
};

export default nextConfig;
