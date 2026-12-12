import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The transcript is for people already reading the Education card, so search engines are asked not to
  // list the PDF when someone looks up Rohan's name.
  async headers() {
    return [
      {
        source: "/transcript.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
