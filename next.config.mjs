/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: '/api/:path*', destination: 'http://localhost:8040/api/:path*' },
      { source: '/health/:path*', destination: 'http://localhost:8040/health/:path*' },
      { source: '/metrics', destination: 'http://localhost:8040/metrics' },
    ];
  },
};
export default nextConfig;
