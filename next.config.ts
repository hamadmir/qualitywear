import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
    minimumCacheTTL: 2678400, // 31 days; uploaded files never change (new uploads get new names)
    remotePatterns: [{ protocol: "https", hostname: "jgehgvehlgpwtkkstuea.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },
  // Old product URLs, kept working after products were renamed for SEO.
  async redirects() {
    return [
      { source: "/product/hood", destination: "/product/mens-colour-block-fleece-hoodie", permanent: true },
      { source: "/product/polo-zipper", destination: "/product/mens-zip-up-polo-collar-sweatshirt", permanent: true },
      { source: "/product/amiri-sweat", destination: "/product/mens-crew-neck-print-sweatshirt", permanent: true },
      { source: "/product/sweat-shirt", destination: "/product/mens-half-zip-polo-collar-fleece-sweatshirt", permanent: true },
      { source: "/product/trouser", destination: "/product/mens-black-trouser-white-side-stripes", permanent: true },
      { source: "/product/acid-wash-trouser", destination: "/product/mens-acid-wash-scuba-baggy-trouser", permanent: true },
      { source: "/product/scuba-tracksuit", destination: "/product/mens-scuba-tracksuit", permanent: true },
      { source: "/product/shirt", destination: "/product/mens-wool-check-shirt", permanent: true },
      { source: "/product/muffler", destination: "/product/mens-wool-check-muffler", permanent: true },
      { source: "/product/muffler-ids3", destination: "/product/mens-grey-pattern-muffler", permanent: true },
      { source: "/product/muffler-1sv7", destination: "/product/mens-black-beige-geometric-muffler", permanent: true },
      { source: "/product/muffler-rcsx", destination: "/product/mens-black-white-pattern-muffler", permanent: true },
      { source: "/product/muffler-54ji", destination: "/product/mens-navy-blue-pattern-muffler", permanent: true },
      { source: "/product/muffler-049d", destination: "/product/mens-choco-brown-muffler", permanent: true },
      { source: "/product/muffler-78xa", destination: "/product/mens-black-printed-muffler", permanent: true },
      { source: "/product/coord-set", destination: "/product/mens-denim-coord-set-jacket-jeans", permanent: true },
      { source: "/product/jeans", destination: "/product/mens-straight-fit-jeans", permanent: true },
    ];
  },
};

export default nextConfig;
