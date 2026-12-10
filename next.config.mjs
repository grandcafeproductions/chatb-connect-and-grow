/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/online-restaurant",
        destination: "/online-restorent",
        permanent: true,
      },
      {
        source: "/e-commerce",
        destination: "/ecommerce",
        permanent: true,
      },
      {
        source: "/offline-store",
        destination: "/offline-stores",
        permanent: true,
      },
      {
        source: "/delivery",
        destination: "/delivery-business",
        permanent: true,
      },
      {
        source: "/travel-tourisum",
        destination: "/travel-and-tourism",
        permanent: true,
      },
      {
        source: "/travel-tourism",
        destination: "/travel-and-tourism",
        permanent: true,
      },
    ];
  },
  eslint: {
    ignoreDuringBuilds: true, // Disable ESLint during build
  },
  images: {
    remotePatterns: [
      // Cloudinary
      {
        protocol: "https",
        hostname: "*.cloudinary.com",
        pathname: "/**",
      },

      // Google
      {
        protocol: "https",
        hostname: "*.googleapis.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.google.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.googleusercontent.com",
        pathname: "/**",
      },

      // WhatsApp
      {
        protocol: "https",
        hostname: "*.whatsapp.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.gupshup.io",
        pathname: "/**",
      },

      // YouTube
      {
        protocol: "https",
        hostname: "*.ytimg.com",
        pathname: "/**",
      },

      // Pexels
      {
        protocol: "https",
        hostname: "*.pexels.com",
        pathname: "/**",
      },

      // AWS S3 (THIS FIXES YOUR ERROR)
      {
        protocol: "https",
        hostname: "*.amazonaws.com",
        pathname: "/**",
      },

      // CloudFront (wildcard allowed)
      {
        protocol: "https",
        hostname: "*.cloudfront.net",
        pathname: "/**",
      },

      // Facebook / Instagram
      {
        protocol: "https",
        hostname: "*.fbsbx.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.cdninstagram.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.fbcdn.net",
        pathname: "/**",
      },

      // Lovable
      {
        protocol: "https",
        hostname: "*.lovable.app",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
