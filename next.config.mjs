/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig = {
  reactStrictMode: true,
  ...(isGitHubPages
    ? { output: 'export', basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined }
    : { output: 'standalone' }),
  poweredByHeader: false,
  compress: true,
  // The standalone server uses these headers; Pages' static host cannot set them.
  ...(!isGitHubPages && {
    async headers() {
      return [
        {
          source: '/resume/:file*',
          headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }],
        },
        {
          source: '/:path*',
          headers: [
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          ],
        },
      ];
    },
  }),
};
export default nextConfig;
