import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Canonical English URLs are unprefixed.
      {
        source: "/en",
        destination: "/",
        permanent: true,
      },
      {
        source: "/en/work",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/en/work/:slug",
        destination: "/work/:slug",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/#about",
        permanent: true,
      },
      {
        source: "/pt/about",
        destination: "/pt#about",
        permanent: true,
      },
      {
        source: "/work/elidahub",
        destination: "/work/felixhub",
        permanent: true,
      },
      {
        source: "/pt/work/elidahub",
        destination: "/pt/work/felixhub",
        permanent: true,
      },
    ]
  },
  async rewrites() {
    return [
      // Serve the default locale (en) from unprefixed URLs.
      {
        source: "/",
        destination: "/en",
      },
      {
        source: "/work",
        destination: "/en/work",
      },
      {
        source: "/work/:slug",
        destination: "/en/work/:slug",
      },
    ]
  },
}

export default nextConfig
