/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,

  // GitHub Pages project URL:
  // https://davetembe304-tech.github.io/artist-scout/
  output: 'export',
  basePath: '/artist-scout',

  images: {
    unoptimized: true,
  },

  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
};

module.exports = nextConfig;
