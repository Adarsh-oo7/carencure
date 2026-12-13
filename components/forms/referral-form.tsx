'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { submitEnquiry } from '@/lib/confirmed-enquiry'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'

const referralSchema = z.object({
  referrerName: z.string().min(2, 'Name must be at least 2 characters'),
  referrerEmail: z.string().email('Invalid email address'),
  referrerPhone: z.string().min(10, 'Please enter a valid phone number'),
  patientName: z.string().min(2, 'Patient name must be at least 2 characters'),
  patientEmail: z.string().email('Invalid email address'),
  patientPhone: z.string().min(10, 'Please enter a valid phone number'),
  relationship: z.string().min(1, 'Please specify your relationship'),
  message: z.string().optional(),
})

type ReferralFormValues = z.infer<typeof referralSchema>

export function ReferralForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const form = useForm<ReferralFormValues>({
    resolver: zodResolver(referralSchema),
    defaultValues: {
      referrerName: '',
      referrerEmail: '',
      referrerPhone: '',
      patientName: '',
      patientEmail: '',
      patientPhone: '',
      relationship: '',
      message: '',
    },
  })

  async function onSubmit(data: ReferralFormValues) {
    setError('')
    setLoading(true)
    try {
      await submitEnquiry({
        _subject: `🚨 New Hospital Referral: ${data.patientName} (${data.referrerName} - ${data.relationship})`,
        _template: 'table',
        _captcha: 'false',
        _cc: 'hello@carencure.com.au',
        'Form Type': 'Hospital / Healthcare Provider Referral',
        'Referrer Name': data.referrerName,
        'Referrer Email': data.referrerEmail,
        'Referrer Phone': data.referrerPhone,
        'Referrer Role / Relationship': data.relationship,
        'Patient Name': data.patientName,
        'Patient Email': data.patientEmail,
        'Patient Phone': data.patientPhone,
        'Clinical Notes / Message': data.message || 'None provided',
        'Submitted At': new Date().toLocaleString('en-AU', { timeZone: 'Australia/Perth' }),
      })
      setSubmitted(true)
      form.reset()
    } catch {
      setError('We could not confirm your referral right now. Please call 1300 919 663 or email hello@carencure.com.au.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {submitted && (
          <div className="p-4 rounded-lg bg-green-50 border border-green-200 text-green-800">
            Thank you for your referral! We&apos;ll reach out shortly.
          </div>
        )}

        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-semibold text-secondary mb-4">Your Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="referrerName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="Your name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="referrerEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Email *</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="your@email.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="referrerPhone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Phone *</FormLabel>
                  <FormControl>
                    <Input placeholder="+1 (234) 567-890" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="relationship"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Relationship *</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Family, Friend, Colleague" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-semibold text-secondary mb-4">Patient Information</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="patientName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Patient Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="Patient name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="patientEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Patient Email *</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="patient@email.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="patientPhone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Patient Phone *</FormLabel>
                  <FormControl>
                    <Input placeholder="+1 (234) 567-890" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Additional Information</FormLabel>
              <FormControl>
                <textarea
                  placeholder="Any additional information about the patient..."
                  className="w-full px-4 py-2 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  rows={4}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Submitting…' : 'Submit Referral'}
        </Button>
      </form>
    </Form>
  )
}
