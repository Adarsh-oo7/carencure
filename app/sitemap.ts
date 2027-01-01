import { MetadataRoute } from 'next'
import { fundedPages, hubPath } from '@/lib/funded-pages'

export const dynamic = 'force-static'

const BASE_URL = 'https://carencure.com.au'

// Omit lastModified until per-page content modification dates are available.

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

// Must match slug values in lib/blog-data.ts
const blogSlugs = [
  'benefits-of-home-nursing-care',
  'post-surgery-recovery-tips',
  'managing-chronic-diseases',
  'wound-care-best-practices',
  'how-to-find-a-private-nurse-in-perth',
  'home-care-packages-perth-nursing',
  'signs-your-parent-needs-in-home-nursing',
  'hospital-discharge-what-happens-next',
  'best-home-care-providers-perth',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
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

  const suburbPages: MetadataRoute.Sitemap = suburbs.map((suburb) => ({
    url: `${BASE_URL}/locations/${suburb}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const blogPages: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const fundedLandingPages: MetadataRoute.Sitemap = fundedPages.map((p) => ({
    url: `${BASE_URL}${hubPath(p.hub)}/${p.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  return [...staticPages, ...fundedLandingPages, ...suburbPages, ...blogPages]
}
