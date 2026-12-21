import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { getBlogPost, getAllBlogPosts } from '@/lib/blog-data'
import { Button } from '@/components/ui/button'
import { Calendar, User, Clock, Tag, ArrowLeft, ArrowRight } from 'lucide-react'
import { BreadcrumbSchema } from '@/components/schema'
import { TrustCredibilityStrip } from '@/components/sections/trust-credibility-strip'
import { ContactForm } from '@/components/contact-form'

// Pre-build all blog post pages at build time (SSG)
export function generateStaticParams() {
  const posts = getAllBlogPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export const dynamic = 'force-static'

// Dynamic metadata per post
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    return { title: 'Post Not Found | Care N Cure Blog' }
  }

  return {
    title: post.title.length > 44 ? { absolute: post.title } : post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    keywords: post.tags,
    alternates: {
      canonical: `https://carencure.com.au/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: `https://carencure.com.au/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [post.author],
      images: [
        {
          url: post.image,
          width: 800,
          height: 400,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    notFound()
  }

  // Article JSON-LD schema
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: `https://carencure.com.au${post.image}`,
    author: {
      '@type': 'Person',
      name: post.author,
      worksFor: {
        '@type': 'Organization',
        name: 'Care N Cure Nursing Care Services',
        url: 'https://carencure.com.au',
      },
    },
    publisher: {
      '@type': 'Organization',
      name: 'Care N Cure Nursing Care Services',
      url: 'https://carencure.com.au',
      logo: {
        '@type': 'ImageObject',
        url: 'https://carencure.com.au/logo.png',
        width: 200,
        height: 200,
      },
    },
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://carencure.com.au/blog/${post.slug}`,
    },
    keywords: post.tags.join(', '),
    articleSection: post.category,
    inLanguage: 'en-AU',
    about: {
      '@type': 'MedicalBusiness',
      name: 'Care N Cure Nursing Care Services',
    },
  }

  const contentParagraphs = post.content.split('\n\n').filter((p) => p.trim())

  return (
    <>
      {/* Article JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BreadcrumbSchema items={[
        { name: 'Home', href: '/' },
        { name: 'Blog', href: '/blog' },
        { name: post.title, href: `/blog/${post.slug}` },
      ]} />

      {/* Hero */}
      <section className="bg-navy py-16 sm:py-20">
        <div className="section-container max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-teal-accent/20 text-teal-accent">
              {post.category}
            </span>
          </div>

          <h1 className="text-white font-bold text-3xl sm:text-4xl leading-tight mb-6">
            {post.title}
          </h1>

          <p className="text-white/80 text-lg leading-relaxed mb-8">{post.excerpt}</p>

          <div className="flex flex-wrap items-center gap-6 text-white/60 text-sm border-t border-white/10 pt-6">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-AU', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </time>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.readTime} min read</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured image */}
      <div className="section-container max-w-4xl -mt-6 mb-2">
        <div className="relative h-56 sm:h-80 rounded-2xl overflow-hidden shadow-lg border border-border">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Article Body */}
      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
            {/* Content */}
            <article className="lg:col-span-8 prose max-w-none">
              {post.slug === 'wound-care-best-practices' && (
                <aside className="not-prose mb-6 rounded-xl border border-border bg-surface p-4 text-sm">
                  <p className="text-body">Need a nurse to help with a dressing in Perth? Read about <Link href="/wound-care" className="text-teal-text font-semibold hover:underline">in-home wound care and dressing visits</Link> or <Link href="/contact" className="text-teal-text font-semibold hover:underline">ask about availability</Link>.</p>
                </aside>
              )}
              <div className="space-y-5">
                {contentParagraphs.map((paragraph, index) => {
                  const renderMarkdown = (text: string) => {
                    return text
                      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-teal-text hover:underline font-semibold">$1</a>')
                  }

                  if (paragraph.startsWith('## ')) {
                    return (
                      <h2
                        key={index}
                        className="text-navy text-2xl font-bold mt-8 mb-4"
                        dangerouslySetInnerHTML={{ __html: renderMarkdown(paragraph.replace('## ', '')) }}
                      />
                    )
                  }
                  if (paragraph.startsWith('### ')) {
                    return (
                      <h3
                        key={index}
                        className="text-navy text-xl font-bold mt-6 mb-3"
                        dangerouslySetInnerHTML={{ __html: renderMarkdown(paragraph.replace('### ', '')) }}
                      />
                    )
                  }
                  if (paragraph.startsWith('1. ') || paragraph.startsWith('- ')) {
                    const items = paragraph.split('\n').filter((item) => item.trim())
                    return (
                      <ul key={index} className="space-y-2 text-body">
                        {items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-teal-accent mt-1 font-bold flex-shrink-0">•</span>
                            <span
                              dangerouslySetInnerHTML={{
                                __html: renderMarkdown(
                                  item.replace(/^\d+\.\s/, '').replace(/^-\s/, '')
                                ),
                              }}
                            />
                          </li>
                        ))}
                      </ul>
                    )
                  }
                  return (
                    <p
                      key={index}
                      className="text-body leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: renderMarkdown(paragraph),
                      }}
                    />
                  )
                })}
              </div>

              {/* Bottom article CTA for Private Nursing */}
              <div className="mt-8 p-6 bg-teal-50/50 rounded-2xl border border-teal-100/50">
                <h4 className="text-navy font-bold text-lg mb-2">Looking for a Private Registered Nurse at Home?</h4>
                <p className="text-body text-sm leading-relaxed mb-0">
                  Because the people you love deserve to stay home safely, Care N Cure provides dedicated, consistent registered nursing care across Perth. Learn more about our <Link href="/private-nursing" className="text-teal-text hover:underline font-semibold">Private Nursing at Home</Link> services, or contact us to discuss your family&apos;s needs.
                </p>
              </div>

              {/* Tags */}
              <div className="mt-10 pt-6 border-t border-border flex flex-wrap items-center gap-2">
                <Tag className="w-4 h-4 text-body" />
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium px-3 py-1 rounded-full bg-surface border border-border text-body"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 space-y-6">
                {/* CTA Card + Direct Enquiry Form */}
                <div className="card-base p-6 border-2 border-teal-accent/30 space-y-4">
                  <div>
                    <h3 className="text-navy font-bold text-lg mb-1">Need a Perth Nurse at Home?</h3>
                    <p className="text-body text-xs leading-relaxed">
                      $110–$160/hr ($0 travel within 50km) · Support at Home 0% clinical co-pay · 24–48h start.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href="tel:1300919663"
                      className="flex items-center justify-center gap-1.5 bg-teal-accent hover:bg-teal-dark text-navy font-extrabold text-xs py-2.5 px-3 rounded-xl transition-colors"
                    >
                      Call 1300 919 663
                    </a>
                    <a
                      href="https://wa.me/61481748516?text=Hi%20Care%20N%20Cure%2C%20I%20was%20reading%20your%20nursing%20guide%20and%20would%20like%20to%20enquire."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs py-2.5 px-3 rounded-xl transition-colors"
                    >
                      WhatsApp RN
                    </a>
                  </div>
                  <ContactForm
                    title="Request an RN Assessment"
                    subtitle="Leave your phone number for a 2-hour nurse callback."
                  />
                </div>

                {/* Related services */}
                <div className="card-base p-6">
                  <h4 className="text-navy font-bold mb-4">Our Services</h4>
                  <ul className="space-y-2">
                    {[
                      { label: 'Support at Home Nursing', href: '/support-at-home' },
                      { label: 'Plan & Partner-Managed SaH', href: '/support-at-home/plan-managed' },
                      { label: 'Plan-Managed NDIS Nursing', href: '/ndis-nursing/plan-managed' },
                      { label: 'Post-Hospital Care', href: '/post-hospital-care' },
                      { label: 'Wound Care & Dressing', href: '/wound-care' },
                      { label: 'Medication Management', href: '/medication-management' },
                      { label: 'Private Nursing', href: '/private-nursing' },
                      { label: 'Aged Care at Home Perth', href: '/aged-care-at-home-perth' },
                      { label: 'All Perth Suburbs', href: '/locations' },
                    ].map(({ label, href }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className="text-sm text-body hover:text-teal-accent flex items-center gap-1 transition-colors"
                        >
                          <ArrowRight className="w-3 h-3" />
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <TrustCredibilityStrip />

      {/* Back to blog */}
      <section className="py-10 bg-surface border-t border-border">
        <div className="section-container text-center">
          <Link href="/blog" className="btn-outline inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to all articles
          </Link>
        </div>
      </section>
    </>
  )
}