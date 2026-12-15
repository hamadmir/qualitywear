import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old product URLs, kept working after products were renamed for SEO.
  async redirects() {
    return [
      { source: "/product/hood", destination: "/product/mens-colour-block-fleece-hoodie", permanent: true },
      { source: "/product/polo-zipper", destination: "/product/mens-zip-up-polo-collar-sweatshirt", permanent: true },
      { source: "/product/amiri-sweat", destination: "/product/mens-crew-neck-print-sweatshirt", permanent: true },
    ];
  },
};

export default nextConfig;
