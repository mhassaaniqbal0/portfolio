import type { NextConfig } from "next";

const config: NextConfig = { turbopack: { root: __dirname }, poweredByHeader: false, images: { qualities: [95] } };

export default config;
