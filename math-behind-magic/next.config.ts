import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

// 1. Plugin'i burada tanımla
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// 2. nextConfig'i sarmalayarak export et
export default withNextIntl(nextConfig);