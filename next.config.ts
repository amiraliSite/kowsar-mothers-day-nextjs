import type { NextConfig } from 'next';

const isGhPages = process.env.GITHUB_PAGES === 'true';
const repoBasePath = isGhPages ? '/kowsar-mothers-day-nextjs' : '';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: repoBasePath,
  assetPrefix: isGhPages ? `${repoBasePath}/` : undefined,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: repoBasePath,
  },
};

export default nextConfig;
