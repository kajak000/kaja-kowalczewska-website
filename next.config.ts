import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Uploads reach the server through a server action, and the default cap
      // on that body is 1 MB. The app refuses files over 4 MB itself, so this
      // sits just above that to leave room for multipart overhead, while
      // staying under Vercel's own 4.5 MB request limit.
      bodySizeLimit: "4.4mb",
    },
  },
};

export default nextConfig;
