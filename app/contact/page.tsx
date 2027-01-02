import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { ContactForm } from '@/components/contact-form'
import { Phone, Mail, MapPin, ShieldCheck, Navigation, MessageCircle, Send, Star, Instagram, Clock, ArrowRight, Stethoscope } from 'lucide-react'
import { MedicalBusinessSchema } from '@/components/schema'

export const metadata: Metadata = {
  title: {
    absolute: 'Contact Home Nursing Perth | 1300 919 663 | Care N Cure',
  },
  description:
    'Contact Care N Cure for 24/7 phone and nursing support across Greater Perth. Home visits by arrangement. ABN 87 152 479 362; Gosnells base, no walk-ins.',
  keywords: [
    'care n cure contact',
    'care n cure nursing phone number',
    'care n cure gosnells address',
    'enquire home nursing perth',
  ],
  alternates: { canonical: 'https://carencure.com.au/contact' },
  openGraph: {
    title: 'Contact Care N Cure Perth | 1300 919 663 | Nurse Intake & Enquiries',
    description:
      'Contact Care N Cure directly by phone, WhatsApp, or online enquiry. 2232B Albany Hwy, Gosnells WA. In-home assessments arranged subject to appointment availability across Perth.',
    url: 'https://carencure.com.au/contact',
    type: 'website',
    siteName: 'Care N Cure Nursing Care Services',
    locale: 'en_AU',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Care N Cure Perth | 1300 919 663',
    description: 'Phone and nursing support 24/7; home assessments across Perth by arrangement.',
  },
}

const EMAIL = 'hello@carencure.com.au'
const PHONE = '1300 919 663'
const PHONE_HREF = 'tel:1300919663'
const WHATSAPP_HREF = 'https://wa.me/61481748516?text=Hi%20Care%20N%20Cure%2C%20I%20would%20like%20to%20enquire%20about%20your%20nursing%20services.'
const SMS_HREF = 'sms:+61481748516'
const INSTAGRAM_HREF = 'https://www.instagram.com/carencurenursing/?utm_source=ig_web_button_share_sheet'
const GOOGLE_PROFILE_HREF = 'https://share.google/TWCuyt9lv2XjOgTxH'

export default function ContactPage() {
  return (
    <>
      <MedicalBusinessSchema />

      <PageHeader
        title="Contact Care N Cure – Perth & Gosnells Home Nursing"
        subtitle="Speak directly with an AHPRA Registered Nurse Coordinator by phone (24/7), WhatsApp, SMS, or online form. In-home visits arranged from our Gosnells headquarters (no walk-ins)."
        breadcrumbItems={[{ name: 'Contact', href: '/contact' }]}
        label="Gosnells Headquarters · Greater Perth Home Nursing"
      />

      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Direct Communication Hub */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="section-label mb-2">Instant Clinical Connect</p>
                <h2 className="text-navy text-3xl md:text-4xl font-bold leading-tight">
                  Reach Out Directly to Our Nursing Team
                </h2>
                <div className="section-divider my-4" />
                <p className="text-body text-base leading-relaxed">
                  Speak directly with our registered nurse coordinator about clinical guidance, hospital discharge support, or a <strong>free initial clinical assessment</strong> (Registered Nursing visits starting <strong>$80*</strong> across Perth metro).
                </p>
              </div>

              {/* Service Area Banner */}
              <div className="p-4 bg-teal-subtle/50 border border-teal-border rounded-2xl flex items-center gap-3 shadow-xs">
                <Navigation className="w-6 h-6 text-teal-accent shrink-0" />
                <div>
                  <h4 className="font-bold text-navy text-sm">Greater Perth &amp; Surrounding WA Coverage</h4>
                  <p className="text-body text-xs mt-0.5">We cover Greater Perth suburbs and surrounding WA regions from our Gosnells headquarters (2232B Albany Hwy) with transparent visit and travel terms confirmed upfront during clinical intake.</p>
                </div>
              </div>

              {/* Direct Reach Out Action Grid */}
              <div className="space-y-4 pt-2">
                <h3 className="text-navy text-xl font-bold">Choose Your Preferred Direct Channel</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Direct Call Button */}
                  <a
                    href={PHONE_HREF}
                    className="p-5 rounded-2xl border-2 border-teal-accent bg-teal-subtle/30 hover:bg-teal-subtle transition-all duration-200 flex items-center gap-4 group shadow-sm"
                  >
                    <div className="w-12 h-12 rounded-xl bg-teal-accent text-navy-dark flex items-center justify-center font-bold shrink-0 group-hover:scale-105 transition-transform">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-teal-text">Phone Enquiries 24/7</span>
                      <h4 className="text-navy text-lg font-bold leading-tight">Call 1300 919 663</h4>
                      <p className="text-body text-xs mt-0.5">Speak with an AHPRA RN</p>
                    </div>
                  </a>

                  {/* WhatsApp Enquiries */}
                  <a
                    href={WHATSAPP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-5 rounded-2xl border border-emerald-200 bg-emerald-50/50 hover:bg-emerald-100/50 transition-all duration-200 flex items-center gap-4 group shadow-sm"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">WhatsApp Enquiries</span>
                      <h4 className="text-navy text-lg font-bold leading-tight">WhatsApp Chat</h4>
                      <p className="text-body text-xs mt-0.5">+61 481 748 516</p>
                    </div>
                  </a>

                  {/* SMS Texting */}
                  <a
                    href={SMS_HREF}
                    className="p-5 rounded-2xl border border-sky-200 bg-sky-50/50 hover:bg-sky-100/50 transition-all duration-200 flex items-center gap-4 group shadow-sm"
                  >
                    <div className="w-12 h-12 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Send className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">Direct SMS</span>
                      <h4 className="text-navy text-lg font-bold leading-tight">Text Us (SMS)</h4>
                      <p className="text-body text-xs mt-0.5">Mobile: 0481 748 516</p>
                    </div>
                  </a>

                  {/* Direct Email */}
                  <a
                    href={`mailto:${EMAIL}`}
                    className="p-5 rounded-2xl border border-slate-200 bg-surface hover:bg-slate-100/80 transition-all duration-200 flex items-center gap-4 group shadow-sm"
                  >
                    <div className="w-12 h-12 rounded-xl bg-navy text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Email Consult</span>
                      <h4 className="text-navy text-base font-bold leading-tight truncate">{EMAIL}</h4>
                      <p className="text-body text-xs mt-0.5">Online enquiries</p>
                    </div>
                  </a>

                  {/* Instagram DM */}
                  <a
                    href={INSTAGRAM_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-5 rounded-2xl border border-pink-200 bg-pink-50/40 hover:bg-pink-100/50 transition-all duration-200 flex items-center gap-4 group shadow-sm"
                  >
                    <div className="w-12 h-12 rounded-xl text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform" style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}>
                      <Instagram className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-pink-700">Social Media</span>
                      <h4 className="text-navy text-lg font-bold leading-tight">Instagram DM</h4>
                      <p className="text-body text-xs mt-0.5">@carencurenursing</p>
                    </div>
                  </a>

                  {/* Google Business Profile & Reviews */}
                  <a
                    href={GOOGLE_PROFILE_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-5 rounded-2xl border border-amber-200 bg-amber-50/40 hover:bg-amber-100/50 transition-all duration-200 flex items-center gap-4 group shadow-sm"
                  >
                    <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Star className="w-6 h-6 fill-white" />
                    </div>
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">Google Verified</span>
                      <h4 className="text-navy text-lg font-bold leading-tight">Google Business Profile</h4>
                      <p className="text-body text-xs mt-0.5">View our business listing and location</p>
                    </div>
                  </a>

                </div>
              </div>

              {/* Office Location, Hours & Map */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-teal-accent shrink-0 mt-1" />
                  <div>
                    <h3 className="text-navy text-lg font-bold">Practice Headquarters</h3>
                    <p className="text-navy font-semibold text-sm mt-0.5">
                      <Link href="/locations/gosnells" className="hover:text-teal-text underline">
                        2232B Albany Hwy, Gosnells WA 6110, Australia
                      </Link>
                    </p>
                    <p className="text-body text-xs mt-0.5">
                      Serving{' '}
                      <Link href="/locations/gosnells" className="text-teal-text font-semibold hover:underline">Gosnells</Link>,{' '}
                      <Link href="/locations/maddington" className="text-teal-text font-semibold hover:underline">Maddington</Link>,{' '}
                      <Link href="/locations/thornlie" className="text-teal-text font-semibold hover:underline">Thornlie</Link>,{' '}
                      <Link href="/locations/kenwick" className="text-teal-text font-semibold hover:underline">Kenwick</Link>,{' '}
                      <Link href="/locations/southern-river" className="text-teal-text font-semibold hover:underline">Southern River</Link>,{' '}
                      <Link href="/locations/canning-vale" className="text-teal-text font-semibold hover:underline">Canning Vale</Link>,{' '}
                      <Link href="/locations/harrisdale" className="text-teal-text font-semibold hover:underline">Harrisdale</Link>,{' '}
                      <Link href="/locations/armadale" className="text-teal-text font-semibold hover:underline">Armadale</Link>, and Greater Perth &amp; surrounding WA regions.
                    </p>
                  </div>
                </div>

                {/* Operating & Clinical Hours Clarification */}
                <div className="p-4 bg-surface rounded-xl border border-border flex items-start gap-3">
                  <Clock className="w-5 h-5 text-teal-accent shrink-0 mt-0.5" />
                  <div className="text-xs text-body space-y-1">
                    <p className="font-bold text-navy text-sm">Phone and visit availability</p>
                    <p>
                      <strong>Phone enquiries and nursing support:</strong> Available 24/7.
                    </p>
                    <p>
                      <strong>In-home nursing visits:</strong> By arrangement, including weekends. Please call ahead; the Gosnells office does not accept walk-ins.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                  <iframe
                    src="https://maps.google.com/maps?q=2232B+Albany+Hwy,+Gosnells+WA+6110,+Australia&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="280"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    title="Care N Cure Nursing Care Services Gosnells Perth Location Map"
                  />
                </div>
              </div>

              {/* Security Shield Card */}
              <div className="card-base p-6 bg-surface border border-border flex gap-4 items-start">
                <ShieldCheck className="w-6 h-6 text-teal-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-navy font-bold text-sm">Clinical Duty of Care & Privacy</h4>
                  <p className="text-body text-xs mt-1 leading-relaxed">
                    Care N Cure Nursing Care Services (ABN 87 152 479 362) is a Western Australian nursing care business. We treat health information as private. Read our privacy policy for information about how we handle personal and clinical information.
                  </p>
                </div>
              </div>

            </div>

            {/* Right Column: Direct Callback / Booking Form */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 space-y-6">
                <div className="card-base overflow-hidden border border-border shadow-sm">
                  <div className="p-1.5 bg-teal-accent" />
                  <ContactForm
                    title="Request a Care Callback"
                    subtitle="If you prefer us to contact you, leave your details below and a Registered Nurse Coordinator will call you back."
                  />
                </div>

                <div className="bg-surface p-6 rounded-2xl border border-border space-y-3">
                  <div className="flex items-center gap-2 text-navy font-bold text-sm">
                    <Clock className="w-4 h-4 text-teal-accent" />
                    <span>Home Visit Scheduling</span>
                  </div>
                  <p className="text-body text-xs leading-relaxed">
                    We aim to arrange an initial assessment within 24–48 hours, subject to clinical suitability and availability. Same-day assessments may be available. The initial clinical assessment is free; subsequent nursing visits and travel terms are confirmed in writing before booking. Actual home visits are by arrangement. Phone and nursing support are available 24/7; call 000 for emergencies.
                  </p>
                </div>

                <div className="bg-surface p-6 rounded-2xl border border-border space-y-3">
                  <div className="flex items-center gap-2 text-navy font-bold text-sm">
                    <Stethoscope className="w-4 h-4 text-teal-accent" />
                    <span>Healthcare Professional Referrals</span>
                  </div>
                  <p className="text-body text-xs leading-relaxed">
                    Are you a GP, hospital discharge planner, or allied clinician? Use our streamlined patient referral pathway.
                  </p>
                  <Link
                    href="/referrals"
                    className="text-teal-accent font-semibold text-xs hover:underline flex items-center gap-1 mt-1"
                  >
                    Go to Referral Page <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
