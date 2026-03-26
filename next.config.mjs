/** @type {import('next').NextConfig} */
// Cache invalidation timestamp: 2026-03-26-v10-pricing-verified
const nextConfig = {
  // Disable module caching to force fresh resolution
  webpack: (config) => {
    config.cache = false
    return config
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
