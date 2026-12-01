/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Service pages that moved when services were split into two divisions.
  async redirects() {
    return [
      { source: "/services/reputation-and-growth/google-business-profile", destination: "/services/google-business-profile", permanent: true },
      { source: "/services/reputation-and-growth/b2b-lead-generation", destination: "/services/b2b-lead-generation", permanent: true },
    ];
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
