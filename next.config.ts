import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ['cdn11.bigcommerce.com','i.pinimg.com'], // ✅ Add this
  },
};

export default nextConfig;
