import type { Metadata } from 'next'
import { absoluteUrl, site as defaultSite, type Site } from '@/config/site'
import type { Product } from '@/data/products'
import { productImage } from '@/data/products'

export function pageMeta(opts: {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  noindex?: boolean
  absoluteTitle?: boolean
  siteName?: string
}): Metadata {
  const { title, description, path, type = 'website', noindex, absoluteTitle, siteName = defaultSite.name } = opts
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, locale: 'vi_VN', siteName, url: path, title, description },
    twitter: { card: 'summary_large_image', title, description },
    robots: noindex ? { index: false, follow: true } : undefined
  }
}

export const floristId = () => absoluteUrl('/#florist')

export function floristJsonLd(site: Site = defaultSite) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Florist',
    '@id': floristId(),
    name: site.name,
    url: absoluteUrl('/'),
    logo: absoluteUrl('/icon.svg'),
    image: absoluteUrl('/opengraph-image'),
    description: site.description,
    telephone: site.phoneE164,
    email: site.email,
    priceRange: '180.000₫ – 3.000.000₫',
    currenciesAccepted: 'VND',
    paymentAccepted: 'Tiền mặt, Chuyển khoản',
    foundingDate: String(site.foundingYear),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.district,
      addressRegion: site.address.city,
      addressCountry: site.address.country
    },
    ...(site.branches.length
      ? {
          location: site.branches.map((b) => ({
            '@type': 'Place',
            name: b.name || site.name,
            ...(b.phone ? { telephone: b.phone } : {}),
            address: {
              '@type': 'PostalAddress',
              streetAddress: b.street,
              addressLocality: b.district,
              addressRegion: b.city,
              addressCountry: site.address.country
            }
          }))
        }
      : {}),
    ...(site.geo ? { geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng } } : {}),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: site.openingHours.opens,
        closes: site.openingHours.closes
      }
    ],
    areaServed: site.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name: `${name}, ${site.address.city}` })),
    sameAs: site.sameAs
  }
}

export function websiteJsonLd(site: Site = defaultSite) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    name: site.name,
    url: absoluteUrl('/'),
    inLanguage: 'vi-VN',
    publisher: { '@id': floristId() }
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path)
    }))
  }
}

export function productJsonLd(
  p: Product,
  categoryName: string,
  reviews: { name: string; rating: number; content: string; created_at: string }[] = [],
  stats: { count: number; avg: number } = { count: 0, avg: 0 },
  site: Site = defaultSite
) {
  const url = absoluteUrl(`/san-pham/${p.slug}`)
  const validUntil = `${new Date().getFullYear() + 1}-12-31`
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: p.name,
    description: `${p.short} ${p.details}`,
    image: [absoluteUrl(productImage(p, 1200)), absoluteUrl(`/san-pham/${p.slug}/opengraph-image`)],
    sku: p.slug,
    category: categoryName,
    brand: { '@type': 'Brand', name: site.name },
    ...(stats.count > 0
      ? {
          aggregateRating: { '@type': 'AggregateRating', ratingValue: Number(stats.avg.toFixed(1)), reviewCount: stats.count, bestRating: 5, worstRating: 1 },
          review: reviews.slice(0, 5).map((r) => ({
            '@type': 'Review',
            author: { '@type': 'Person', name: r.name },
            datePublished: new Date(r.created_at).toISOString().slice(0, 10),
            reviewBody: r.content,
            reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5, worstRating: 1 }
          }))
        }
      : {}),
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'VND',
      price: p.price,
      priceValidUntil: validUntil,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': floristId() },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', value: p.price >= site.shipping.freeFrom ? 0 : site.shipping.fee, currency: 'VND' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'VN' },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
          transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' }
        }
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'VN',
        returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted'
      }
    }
  }
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
  }
}

export function itemListJsonLd(items: Product[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absoluteUrl(`/san-pham/${p.slug}`),
      name: p.name
    }))
  }
}
