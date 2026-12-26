import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is one page now. Old URLs land on the matching part of it.
  async redirects() {
    return [
      { source: "/products", destination: "/#gitmoire", permanent: true },
      { source: "/products/gitmoire", destination: "/#gitmoire", permanent: true },
      { source: "/gitmoire", destination: "/#gitmoire", permanent: true },
      { source: "/products/hocus", destination: "/#hocus", permanent: true },
      { source: "/products/vitreus", destination: "/#vitreus", permanent: true },
      { source: "/services", destination: "/", permanent: true },
      { source: "/familiars", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
