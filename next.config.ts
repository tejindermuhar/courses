/* eslint-disable @typescript-eslint/ban-ts-comment */
import type { NextConfig } from "next";
//@ts-ignore
import { PrismaPlugin } from "@prisma/nextjs-monorepo-workaround-plugin";

const nextConfig: NextConfig = {
  turbopack: {},
  images: {
    remotePatterns: [
      {
        hostname: "lmspro12.fly.storage.tigris.dev",
        port: "",
        protocol: "https",
      },
    ],
  },
  

};

export default nextConfig;
 