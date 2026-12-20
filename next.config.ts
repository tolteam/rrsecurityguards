import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'qxwyml8xuwxdgws0.public.blob.vercel-storage.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  turbopack: {
    resolveAlias: {
      'next/dist/build/polyfills/polyfill-module':
        require('path').resolve(__dirname, 'lib/empty-polyfill.js'),
    },
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      const path = require("path");
      config.resolve.alias = {
        ...config.resolve.alias,
        "next/dist/build/polyfills/polyfill-module": path.resolve(__dirname, "lib/empty-polyfill.js"),
      };
    }
    return config;
  },
  async redirects() {
    return [
      // Article moved into the armed-security silo (2026-12-19)
      { source: "/services/armed-vs-unarmed-security-guards-orange-county", destination: "/services/armed-security/armed-vs-unarmed-security-guards", permanent: true },
      // Pruned /locations tree (2026-12-19): 301 to the closest service page / home
      { source: "/locations", destination: "/", permanent: true },
      { source: "/locations/:city/:service(armed-security|unarmed-security|mobile-patrol|fire-watch|construction-security|event-security|executive-protection|residential-security|loss-prevention)", destination: "/services/:service", permanent: true },
      { source: "/locations/:path*", destination: "/", permanent: true },
      // Legacy WordPress URL redirects
      {
        source: "/licensed-security-guard-services-irvine-ca",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/about-security-company-irvine",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/contact-security-company",
        destination: "/#contact",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/#contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
