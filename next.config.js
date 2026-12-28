/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    const www = [{ type: 'host', value: 'www\\.myzenbeads\\.com' }]
    return [
      { source: '/', has: www, destination: 'https://myzenbeads.com/en', permanent: true },
      { source: '/:path+', has: www, destination: 'https://myzenbeads.com/:path+', permanent: true },
      { source: '/products/:id(\\d+)', destination: '/products', permanent: false }]
  },
  images: {
    deviceSizes: [360, 480, 640, 828, 1080, 1440, 1920],
    imageSizes: [32, 64, 128, 240, 320],
    formats: ['image/webp'],
  },
}

module.exports = nextConfig
