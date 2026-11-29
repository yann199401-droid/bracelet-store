/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: '/products/:id(\\d+)', destination: '/products', permanent: false }]
  },
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
