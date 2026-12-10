/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/blog/invest',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ['lucide-react', '@base-ui/react', 'fumadocs-ui', 'fumadocs-core'],
  },
};

export default nextConfig;
