import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'CARE N CURE NURSING CARE SERVICES',
    short_name: 'Care N Cure',
    description:
      'AHPRA Registered Nurse home care, wound dressings, medication support and post-hospital recovery across Greater Perth from our Gosnells HQ.',
    start_url: '/',
    display: 'standalone',
    background_color: '#091E30',
    theme_color: '#091E30',
    lang: 'en-AU',
    icons: [
      {
        src: '/icon-light-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
