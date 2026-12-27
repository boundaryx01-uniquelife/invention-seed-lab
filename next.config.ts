import type { NextConfig } from "next";

// 예전 화면 주소로 들어와도 첫 화면으로 보낸다
const OLD = ["news", "today", "generate", "painpoints", "ideas", "failures", "develop", "settings", "login"];

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  images: { unoptimized: true },
  async redirects() {
    return OLD.map((name) => ({ source: `/${name}/:rest*`, destination: "/", permanent: false }));
  },
};

export default nextConfig;
