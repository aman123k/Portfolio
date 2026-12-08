import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // Tree-shake icon/animation packages so only used exports ship
    optimizePackageImports: ["lucide-react", "gsap"],
  },
};

export default nextConfig;
