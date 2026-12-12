import type { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { PersistentUI } from '@/components/persistent-ui'
import { AnalyticsListener } from '@/components/analytics-listener'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://carencure.com.au'),
  title: {
    default: 'Home Nurse Perth | In-Home Nursing Care | Care N Cure',
    template: '%s | Care N Cure',
  },
  description: "Perth's trusted in-home nursing care & private home nurses. AHPRA-registered nurse coordinators for wound care, post-hospital recovery & aged care. Call 1300 919 663.",
  keywords: [
    'home nurse Perth',
    'in home nursing care Perth',
    'home nursing Perth',
    'home care nurse Perth',
    'nurse at home care Perth',
    'private nurse Perth',
    'private nursing Perth',
    'registered nurse home visit Perth',
    'dedicated nurse coordinator',
    'Care N Cure Perth',
    'The Nurse Who Knows You',
    'aged care near me Perth',
  ],
  authors: [
    { name: 'Jinu Maecheril Sukumaran, RN' },
  ],
  creator: 'CARE N CURE NURSING CARE SERVICES',
  publisher: 'CARE N CURE NURSING CARE SERVICES',
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: 'https://carencure.com.au',
    siteName: 'CARE N CURE NURSING CARE SERVICES',
    title: 'Care N Cure Nursing Care Services | At Home Nurse Perth & Aged Care Support',
    description: "Perth's trusted in-home nursing care & private home nurses headquartered at 2232B Albany Hwy, Gosnells. AHPRA-registered nurse coordinators for wound care, post-hospital recovery & aged care. Call 1300 919 663.",
    images: [
      {
        url: 'https://carencure.com.au/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'CARE N CURE NURSING CARE SERVICES — Registered Nurse Home Care Perth WA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Care N Cure Nursing Care Services | At Home Nurse Perth & Aged Care Support',
    description: "Perth's trusted in-home nursing care & private home nurses headquartered at 2232B Albany Hwy, Gosnells. AHPRA-registered nurse coordinators for wound care, post-hospital recovery & aged care. Call 1300 919 663.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/logo.png', sizes: '32x32', type: 'image/png' },
      { url: '/logo.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  alternates: {
    canonical: './',
  },
  verification: {
    other: {
      'msvalidate.01': 'DA5104495A63BDB0DC26BCB169A94A40',
    },
  },
  other: {
    'geo.region': 'AU-WA',
    'geo.placename': 'Gosnells, Perth, WA',
    'geo.position': '-32.0713;116.0021',
    'ICBM': '-32.0713, 116.0021',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-AU" className="scroll-smooth">
      <head>
        <link rel="preload" as="image" href="/herobg-mobile.webp" media="(max-width: 639px)" fetchPriority="high" />
        <link rel="preload" as="image" href="/herobg.webp" media="(min-width: 640px)" fetchPriority="high" />
        <meta name="geo.region" content="AU-WA" />
        <meta name="geo.placename" content="Gosnells, Perth, WA" />
        <meta name="geo.position" content="-32.0713;116.0021" />
        <meta name="ICBM" content="-32.0713, 116.0021" />
        <meta name="msvalidate.01" content="DA5104495A63BDB0DC26BCB169A94A40" />
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; frame-src 'self' https://www.google.com https://*.google.com https://bid.g.doubleclick.net; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://*.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com https://va.vercel-scripts.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https:; connect-src 'self' https://formsubmit.co https://vitals.vercel-insights.com https://*.vercel-analytics.com https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://stats.g.doubleclick.net https://www.google.com https://*.google.com https://www.google.com.au https://cloudflareinsights.com; font-src 'self' data: https://fonts.gstatic.com; form-action 'self' https://formsubmit.co;"
        />
        {/* Google tag (gtag.js) — Google Ads AW-18619597584 + GA4 G-STW2MFLRC5 */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-18619597584" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-18619597584');
              gtag('config', 'G-STW2MFLRC5', {
                'anonymize_ip': true,
                'cookie_flags': 'SameSite=None;Secure'
              });
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased flex flex-col min-h-screen bg-surface`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-navy focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold"
        >
          Skip to main content
        </a>
        <Navigation />
        <main className="flex-1" id="main-content">
          {children}
        </main>
        <Footer />
        <PersistentUI />
        <AnalyticsListener />
      </body>
    </html>
  )
}
