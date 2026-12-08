import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Painel de conteúdo (Decap CMS): /admin abre public/admin/index.html
  async rewrites() {
    return [{ source: "/admin", destination: "/admin/index.html" }];
  },
  async headers() {
    return [{ source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
