/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow images from external domains (e.g. placeholder services)
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "via.placeholder.com",
      },
    ],
  },
};

export default nextConfig;
