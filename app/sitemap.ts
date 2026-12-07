import { MetadataRoute } from 'next'
import { fundedPages, hubPath } from '@/lib/funded-pages'

export const dynamic = 'force-static'

const BASE_URL = 'https://carencure.com.au'

// Dynamic so the sitemap always reflects today when regenerated/deployed
const NOW = new Date().toISOString()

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
  'bunbury',
  'busselton',
  'albany',
  'geraldton',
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
      lastModified: NOW,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    // ── High-priority service pages ──
    {
      url: `${BASE_URL}/aged-care-at-home-perth`,
      lastModified: NOW,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/your-dedicated-nurse`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/personal-care`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.92,
    },
    {
      url: `${BASE_URL}/physiotherapy`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.92,
    },
    {
      url: `${BASE_URL}/nutritionist`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.9,
    },

    {
      url: `${BASE_URL}/post-hospital-care`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/private-nursing`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/community-nursing`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ndis-nursing`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/pricing`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/private-nursing/elderly-care`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/registered-nurses-clinical-care-services`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wound-care`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/palliative-care-perth`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/dementia-care-perth`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/catheter-care-perth`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/respite-care-perth`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/medication-management`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/mobility-support`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/companion-care`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/homecare-packages`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/support-at-home`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/support-at-home-guide`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/hospital-discharge-care-perth`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/funded-care`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // ── Hub & info pages ──
    {
      url: `${BASE_URL}/services`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/locations`,
      lastModified: NOW,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/home-care-north-of-the-river`,
      lastModified: NOW,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/referrals`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/referrals/print`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/review`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: NOW,
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/faq`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/testimonials`,
      lastModified: NOW,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: NOW,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  const suburbPages: MetadataRoute.Sitemap = suburbs.map((suburb) => ({
    url: `${BASE_URL}/locations/${suburb}`,
    lastModified: NOW,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const blogPages: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    lastModified: NOW,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const fundedLandingPages: MetadataRoute.Sitemap = fundedPages.map((p) => ({
    url: `${BASE_URL}${hubPath(p.hub)}/${p.slug}`,
    lastModified: NOW,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  return [...staticPages, ...fundedLandingPages, ...suburbPages, ...blogPages]
}
