import type { NextConfig } from 'next'

// URL gốc của site, dùng cho canonical, sitemap, Open Graph, JSON-LD.
// Ưu tiên NEXT_PUBLIC_SITE_URL (đặt khi có domain riêng), sau đó URL Render tự cấp.
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  'http://localhost:3000'
).replace(/\/$/, '')

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_SITE_URL: siteUrl },
  poweredByHeader: false,
  compress: true,
  eslint: { ignoreDuringBuilds: true },
  trailingSlash: false,
  async redirects() {
    return ['ha-lam', 'binh-tu', 'binh-nguyen', 'binh-quy', 'binh-duong', 'binh-minh', 'que-son', 'tam-ky'].map((slug) => ({
      source: `/shop-hoa-tuoi-${slug}`,
      destination: '/khu-vuc-giao-hoa',
      permanent: true
    }))
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
        ]
      }
    ]
  }
}

export default nextConfig
