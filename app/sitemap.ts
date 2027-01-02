import { MetadataRoute } from 'next'
import { fundedPages, hubPath } from '@/lib/funded-pages'
import { blogPosts } from '@/lib/blog-data'

export const dynamic = 'force-static'

const BASE_URL = 'https://carencure.com.au'
const UPDATED_PRIORITY_DATE = '2027-01-02'
const SITE_UPDATE_DATE = '2026-12-30'

const prioritySuburbs = new Set([
  'gosnells',
  'maddington',
  'thornlie',
  'kenwick',
  'huntingdale',
  'southern-river',
  'canning-vale',
  'harrisdale',
  'piara-waters',
  'armadale',
  'kelmscott',
  'como',
  'applecross',
])

// All suburb slugs — must match suburbsMap keys in app/locations/[suburb]/page.tsx
const suburbs = [
  'nedlands',
  'subiaco',
  'cottesloe',
  'gosnells',
  'armadale',
  'rockingham',
  'applecross',
  'mount-lawley',
  'fremantle',
  'south-perth',
  'claremont',
  'inglewood',
  'booragoon',
  'canning-vale',
  'wembley',
  'floreat',
  'mount-pleasant',
  'leederville',
  'victoria-park',
  'joondalup',
  'midland',
  'scarborough',
  'sorrento',
  'duncraig',
  'joondanna',
  'karrinyup',
  'como',
  'bicton',
  'east-fremantle',
  'shenton-park',
  'dalkeith',
  'city-beach',
  'harrisdale',
  'byford',
  'piara-waters',
  'thornlie',
  'southern-river',
  'forrestdale',
  'willetton',
  'kelmscott',
  'cockburn-central',
  'bull-creek',
  'melville',
  'baldivis',
  'maddington',
  'kenwick',
  'huntingdale',
  'beckenham',
  'langford',
]

// Blog slugs and publication dates are sourced from lib/blog-data.ts

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: UPDATED_PRIORITY_DATE,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    // ── High-priority service pages ──
    {
      url: `${BASE_URL}/aged-care-at-home-perth`,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/your-dedicated-nurse`,
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/personal-care`,
      changeFrequency: 'monthly',
      priority: 0.92,
    },
    {
      url: `${BASE_URL}/physiotherapy`,
      changeFrequency: 'monthly',
      priority: 0.92,
    },
    {
      url: `${BASE_URL}/nutritionist`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },

    {
      url: `${BASE_URL}/post-hospital-care`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/private-nursing`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/after-hours-nursing-perth`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/community-nursing`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ndis-nursing`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/pricing`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/private-nursing/elderly-care`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/registered-nurses-clinical-care-services`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wound-care`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/palliative-care-perth`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/dementia-care-perth`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/catheter-care-perth`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/respite-care-perth`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/medication-management`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/mobility-support`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/companion-care`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/homecare-packages`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/support-at-home`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/support-at-home-guide`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/hospital-discharge-care-perth`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/funded-care`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // ── Hub & info pages ──
    {
      url: `${BASE_URL}/services`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/locations`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/home-care-north-of-the-river`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/referrals`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/referrals/print`,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/review`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog`,
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/faq`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/testimonials`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/privacy`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  const staticPagesWithDates: MetadataRoute.Sitemap = staticPages.map((entry) => ({
    ...entry,
    lastModified: entry.lastModified ?? SITE_UPDATE_DATE,
  }))

  const suburbPages: MetadataRoute.Sitemap = suburbs.map((suburb) => ({
    url: `${BASE_URL}/locations/${suburb}`,
    lastModified: prioritySuburbs.has(suburb) ? UPDATED_PRIORITY_DATE : SITE_UPDATE_DATE,
    changeFrequency: 'monthly' as const,
    priority: prioritySuburbs.has(suburb) ? 0.85 : 0.8,
  }))

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const fundedLandingPages: MetadataRoute.Sitemap = fundedPages.map((p) => ({
    url: `${BASE_URL}${hubPath(p.hub)}/${p.slug}`,
    lastModified: SITE_UPDATE_DATE,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  return [...staticPagesWithDates, ...fundedLandingPages, ...suburbPages, ...blogPages]
}
