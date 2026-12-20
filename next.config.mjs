import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: root,
  async redirects() {
    return [
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/music.html", destination: "/music", permanent: true },
      { source: "/music-detail.html", destination: "/music-detail", permanent: true },
      { source: "/live.html", destination: "/live", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/epk.html", destination: "/about#press", permanent: true },
      { source: "/admin.html", destination: "/admin", permanent: true },
    ];
  },
};

export default nextConfig;
