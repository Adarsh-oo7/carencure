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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const consultationSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  age: z.string().min(1, 'Age is required'),
  serviceType: z.string().min(1, 'Please select a service'),
  message: z.string().optional(),
})

type ConsultationFormValues = z.infer<typeof consultationSchema>

export function ConsultationForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const form = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      age: '',
      serviceType: '',
      message: '',
    },
  })

  async function onSubmit(data: ConsultationFormValues) {
    setError('')
    setLoading(true)
    try {
      await submitEnquiry({
        _subject: `🚨 New Free Consultation Request: ${data.fullName}`,
        _template: 'table',
        _captcha: 'false',
        _cc: 'hello@carencure.com.au',
        'Form Type': 'Free In-Home Consultation',
        'Full Name': data.fullName,
        'Email': data.email,
        'Phone': data.phone,
        'Client Age': data.age,
        'Service Needed': data.serviceType,
        'Message / Situation': data.message || 'None provided',
        'Submitted At': new Date().toLocaleString('en-AU', { timeZone: 'Australia/Perth' }),
      })
      setSubmitted(true)
      form.reset()
    } catch {
      setError('We could not confirm your booking right now. Please call 1300 919 663 or email hello@carencure.com.au.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      {submitted && (
        <div className="p-4 rounded-lg bg-green-50 border border-green-200 text-green-800">
          Thank you for booking a consultation! We&apos;ll contact you soon.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name *</FormLabel>
              <FormControl>
                <Input placeholder="Your name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email *</FormLabel>
              <FormControl>
                <Input type="email" placeholder="your@email.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone Number *</FormLabel>
              <FormControl>
                <Input placeholder="+1 (234) 567-890" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="age"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Age *</FormLabel>
              <FormControl>
                <Input type="number" placeholder="25" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="serviceType"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Service Type *</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="general">General Practice</SelectItem>
                <SelectItem value="preventive">Preventive Care</SelectItem>
                <SelectItem value="emergency">Emergency Services</SelectItem>
                <SelectItem value="surgical">Surgical Services</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="message"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Additional Message</FormLabel>
            <FormControl>
              <textarea
                placeholder="Tell us more about your health concerns..."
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
        {loading ? 'Sending…' : 'Book Consultation'}
      </Button>
    </form>
  )
}
