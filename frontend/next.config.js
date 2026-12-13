/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async rewrites() {
    return [
      {
        source: "/uploads/:path*",
        destination: "http://backend:4000/uploads/:path*",
      },
    ]
  },
  async redirects() {
    return [
      {
        source: "/catalog/cermin-kayu-estetik-handcrafted-tulungagung",
        destination: "/catalog/cermin-kayu",
        permanent: true,
      },
    ]
  },
}
module.exports = nextConfig
