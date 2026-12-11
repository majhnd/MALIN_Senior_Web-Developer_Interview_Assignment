import type { NextConfig } from 'next';

const strapi = new URL(process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337');

const nextConfig: NextConfig = {
  // for the docker image
  output: 'standalone',
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: strapi.protocol.replace(':', '') as 'http' | 'https',
        hostname: strapi.hostname,
        port: strapi.port,
        pathname: '/uploads/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [480, 768, 992, 1280, 1440, 1920, 2560],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
