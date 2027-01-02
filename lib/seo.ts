import type { Metadata } from 'next'

export const SITE_URL = 'https://carencure.com.au'
export const SITE_NAME = 'CARE N CURE NURSING CARE SERVICES'

export interface OgImageConfig {
  url: string
  width: number
  height: number
  alt: string
}

export const DEFAULT_OG_IMAGE: OgImageConfig = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} — Perth Home Nursing & Aged Care`,
}

interface SocialMetaInput {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  image?: OgImageConfig
  publishedTime?: string
  authors?: string[]
}

/**
 * Generates complete Open Graph and Twitter metadata so child routes never drop
 * og:image / twitter:image or fall back to homepage og:url via Next.js shallow merge.
 */
export function buildSocialMeta({
  title,
  description,
  path,
  type = 'website',
  image,
  publishedTime,
  authors,
}: SocialMetaInput): Pick<Metadata, 'openGraph' | 'twitter'> {
  const normalizedPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  const url = `${SITE_URL}${normalizedPath}`
  const ogImage = image ?? DEFAULT_OG_IMAGE
  const fullImageUrl = ogImage.url.startsWith('http') ? ogImage.url : `${SITE_URL}${ogImage.url}`

  return {
    openGraph: {
      title,
      description,
      url,
      type,
      siteName: SITE_NAME,
      locale: 'en_AU',
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && authors ? { authors } : {}),
      images: [
        {
          url: fullImageUrl,
          width: ogImage.width,
          height: ogImage.height,
          alt: ogImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [fullImageUrl],
    },
  }
}
