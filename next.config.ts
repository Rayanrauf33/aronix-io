import type { NextConfig } from "next"

const securityHeaders = [
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://*.supabase.co",
      "font-src 'self'",
      "connect-src 'self' https://*.supabase.co https://va.vercel-scripts.com https://vitals.vercel-insights.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
]

// Rayan's personal site lives in its own Vercel project and is served here at /muhammadrayanrauf.
// Set PERSONAL_SITE_URL (for example https://rayan-personal-site.vercel.app) in this project's environment.
const PERSONAL_SITE_PATH = "/muhammadrayanrauf"
const personalSiteUrl = process.env.PERSONAL_SITE_URL?.replace(/\/$/, "")

const nextConfig: NextConfig = {
  async rewrites() {
    if (!personalSiteUrl) return []
    return {
      beforeFiles: [
        { source: PERSONAL_SITE_PATH, destination: `${personalSiteUrl}${PERSONAL_SITE_PATH}` },
        { source: `${PERSONAL_SITE_PATH}/:path*`, destination: `${personalSiteUrl}${PERSONAL_SITE_PATH}/:path*` },
      ],
    }
  },
  async redirects() {
    return [
      {
        source: "/services/speed-to-lead",
        destination: "/services/instant-lead-response",
        permanent: true,
      },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  async headers() {
    return [
      {
        // Every path except the personal site, which sets its own headers (it embeds Calendly).
        source: "/((?!muhammadrayanrauf).*)",
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig
