/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Allow static prerendering
  output: 'standalone',
};

export default nextConfig;
