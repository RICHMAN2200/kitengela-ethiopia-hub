/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'kitengelainjerahub.co.ke' }],
        destination: 'https://www.kitengelainjerahub.co.ke/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
