import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */

  images: {
    remotePatterns: [new URL('https://images.pexels.com/**')],
  },
  experimental: {
    ppr: 'incremental',
  },
  devIndicators: {
    // appIsrStatus: true,
    // buildActivity: true,

    position: 'bottom-left',
  },
};

export default nextConfig;
