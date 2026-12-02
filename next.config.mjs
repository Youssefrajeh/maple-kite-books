/** @type {import('next').NextConfig} */
const nextConfig = {
  // Make sure the paid PDF files are bundled with the download route when deployed (e.g. on Vercel).
  outputFileTracingIncludes: {
    "/api/download": ["./private-files/**/*"],
  },
};

export default nextConfig;
