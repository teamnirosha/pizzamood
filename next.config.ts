import type { NextConfig } from "next";

const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline' https: blob:;
    script-src-elem 'self' 'unsafe-inline' 'unsafe-eval' https: blob:;
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
    img-src 'self' blob: data: https: https://*.tile.openstreetmap.org https://*.openstreetmap.org;
    font-src 'self' data: https://fonts.gstatic.com;
    connect-src 'self' https: wss: http: ws:;
    frame-src 'self' https:;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
`
  .replace(/\s{2,}/g, " ")
  .trim();

// Old URLs that used to be redirect pages (now outside app/[lang]). Both languages keep working.
const legacy: [string, string][] = [
  ["/location", "/locations"],
  ["/menu", "/gallery"],
  ["/story", "/franchise"],
  ["/success-stories", "/franchise"],
  ["/partnership-plans", "/investment"],
  ["/what-we-provide", "/support"],
  ["/why-pizzaloot", "/franchise"],
  // Legacy indexed location URLs
  ["/locations/pcmc/chinchwad", "/locations/pune/pimpri"],
  ["/locations/pcmc", "/locations/pune/pimpri"],
  ["/locations/pcmc/:path*", "/locations/pune/pimpri"],
  ["/locations/pune/hinjewadi", "/locations/pune/hinjawadi"],
  ["/locations/pune/karve-nagar", "/locations"],
  ["/locations/pune/kharadi", "/locations"],
  ["/locations/mumbai/andheri-west", "/locations"],
  ["/locations/mumbai/malad-west", "/locations"],
];

const nextConfig: NextConfig = {
  compress: true,
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async redirects() {
    return legacy.flatMap(([from, to]) => [
      { source: from, destination: to, permanent: true },
      { source: `/en${from}`, destination: `/en${to}`, permanent: true },
    ]);
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: cspHeader,
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
