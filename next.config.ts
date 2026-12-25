import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/about",
        destination: "/#about",
        permanent: true,
      },
      {
        source: "/work/elidahub",
        destination: "/work/felixhub",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
