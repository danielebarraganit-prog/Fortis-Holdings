/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Netlify's Next.js runtime handles image optimization automatically.
    // Add remote domains here once real photography sources are chosen.
    remotePatterns: [],
  },
};

module.exports = nextConfig;
