import type { NextConfig } from "next";

// What the pages may load: only this site's own files. Inline scripts stay allowed because Next.js writes them
// into every prerendered page; dropping 'unsafe-inline' takes a nonce, and so a server render per visit.
const CSP = [
  "default-src 'self'",
  // Development only: React's error overlay needs eval, and Vercel Analytics loads a debug script from its own
  // host. In production the analytics script comes from this site.
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

// Vercel adds its comment toolbar, from its own host, to preview deployments. There the policy only logs what it
// would block, so the toolbar works and a real violation still shows up in the console.
const CSP_HEADER =
  process.env.VERCEL_ENV === "preview" ? "Content-Security-Policy-Report-Only" : "Content-Security-Policy";

const nextConfig: NextConfig = {
  // Keep `next dev` from writing an AGENTS.md of instructions for AI tools into this repo.
  agentRules: false,
  experimental: { agentUpgrade: false },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // Not the PDFs: browsers show those in a viewer of their own, which a page's policy can break.
        source: "/((?!.*\\.pdf$).*)",
        headers: [{ key: CSP_HEADER, value: CSP }],
      },
      // The transcript is for people already reading the Education card, so search engines are asked not to
      // list the PDF when someone looks up Rohan's name.
      {
        source: "/transcript.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
