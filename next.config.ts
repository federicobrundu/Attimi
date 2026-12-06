import type { NextConfig } from "next";

/** Il sito è pubblicato su Cloudflare alla radice del dominio: nessun prefisso di percorso */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
