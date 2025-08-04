/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'avatars.githubusercontent.com'],
  },
  // Enable standalone output for Docker
  output: 'standalone',
  // Disable telemetry
  telemetry: false,
}

module.exports = nextConfig
