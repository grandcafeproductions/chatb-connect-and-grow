/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/online-restaurant',
        destination: '/online-restorent',
        permanent: true,
      },
      {
        source: '/e-commerce',
        destination: '/ecommerce',
        permanent: true,
      },
      {
        source: '/offline-store',
        destination: '/offline-stores',
        permanent: true,
      },
      {
        source: '/delivery',
        destination: '/delivery-business',
        permanent: true,
      },
      {
        source: '/travel-tourisum',
        destination: '/travel-and-tourism',
        permanent: true,
      },
      {
        source: '/travel-tourism',
        destination: '/travel-and-tourism',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
