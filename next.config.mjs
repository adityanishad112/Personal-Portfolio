/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Portfolio has no server-side data; keep the first deploy friction-free.
  eslint: { ignoreDuringBuilds: true },
  images: {
    // Allows `next export` / static hosting (GitHub Pages) without an image server.
    unoptimized: true,
  },
};

export default nextConfig;
