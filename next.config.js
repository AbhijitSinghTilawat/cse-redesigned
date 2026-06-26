/** @type {import('next').NextConfig} */
const nextConfig = {
  /* Allow images from external domains if needed */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.iiti.ac.in",
      },
      {
        /* Placeholder for any CDN you use */
        protocol: "https",
        hostname: "placeholder.com",
      },
    ],
  },

  /* Performance: enable experimental features if on Next.js 14+ */
  experimental: {
    optimizeCss: false, /* Set true if you install critters */
  },
};

module.exports = nextConfig;
