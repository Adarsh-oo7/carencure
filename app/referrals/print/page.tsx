import type { Metadata } from 'next'
import { PrintReferralForm } from '@/components/forms/print-referral-form'
import { buildSocialMeta } from '@/lib/seo'

const PAGE_TITLE = 'Printable Clinical Referral Form Perth | Care N Cure'
const PAGE_DESC =
  'Download and print the official Care N Cure clinical referral form for hospital discharge coordinators, GPs, and specialists in Perth, WA.'

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESC,
  alternates: { canonical: 'https://carencure.com.au/referrals/print' },
  robots: {
    index: true,
    follow: true,
  },
  ...buildSocialMeta({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: '/referrals/print',
  }),
}

export default function PrintReferralPage() {
  return (
    <main className="min-h-screen bg-slate-100 py-6 px-4 sm:px-6 print:bg-white print:p-0">
      <PrintReferralForm />
    </main>
  )
}
