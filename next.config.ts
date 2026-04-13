

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    domains: ['raw.githubusercontent.com']
  },
}


export default nextConfig;