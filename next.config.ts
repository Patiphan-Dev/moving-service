import type { NextConfig } from "next";

/**
 * Static export สำหรับ Cloudflare Workers (static assets)
 * security headers ย้ายไปที่ public/_headers เพราะ headers() ใช้กับ output: "export" ไม่ได้
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
