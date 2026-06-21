'use client'

import { useState } from 'react'
import { Mail, MapPin, Phone, Send, Loader } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FadeIn } from '@/components/ui/fade-in'
import { siteConfig } from '@/data/site'

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', service: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setStatus(null)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (data.success) {
        setStatus({ type: 'success', message: 'Thank you! We will get back to you within 24 hours.' })
        setFormData({ name: '', email: '', company: '', service: '', message: '' })
      } else {
        setStatus({ type: 'error', message: data.error || 'Something went wrong. Please try again.' })
      }
    } catch {
      setStatus({ type: 'error', message: 'Network error. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main>
      <section className="pt-28 pb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <FadeIn className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">Get in Touch</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">Ready to start your next project? Let&apos;s discuss how {siteConfig.name} can help.</p>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
            {[
              { icon: Mail, title: 'Email', value: siteConfig.contact.email, desc: 'We respond within 24 hours' },
              { icon: Phone, title: 'Phone', value: siteConfig.contact.phone, desc: 'Mon-Fri 9am-5pm EST' },
              { icon: MapPin, title: 'Location', value: siteConfig.contact.location, desc: 'Serving clients worldwide' },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className="p-5 rounded-xl border border-border/60 bg-card text-center">
                  <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center mx-auto mb-3">
                    <item.icon size={20} className="text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold mb-0.5">{item.title}</h3>
                  <p className="text-xs text-primary font-medium">{item.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="max-w-2xl mx-auto">
            <div className="p-7 rounded-xl border border-border/60 bg-card">
              <h2 className="text-lg font-semibold mb-5">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-medium mb-1.5">Name *</label>
                    <input id="name" type="text" required value={formData.name} onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all" placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium mb-1.5">Email *</label>
                    <input id="email" type="email" required value={formData.email} onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all" placeholder="your@email.com" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company" className="block text-xs font-medium mb-1.5">Company</label>
                    <input id="company" type="text" value={formData.company} onChange={e => setFormData(prev => ({ ...prev, company: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all" placeholder="Your company" />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-xs font-medium mb-1.5">Service Interested In</label>
                    <select id="service" value={formData.service} onChange={e => setFormData(prev => ({ ...prev, service: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all">
                      <option value="">Select a service</option>
                      <option value="AI Consulting">AI Consulting</option>
                      <option value="AI Development">AI Development</option>
                      <option value="Research Services">Research Services</option>
                      <option value="Technology">Technology Development</option>
                      <option value="Strategy">Strategy Consulting</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-medium mb-1.5">Message *</label>
                  <textarea id="message" required rows={4} value={formData.message} onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none" placeholder="Tell us about your project..." />
                </div>
                {status && (
                  <div className={`p-3 rounded-lg text-xs ${status.type === 'success' ? 'bg-primary/8 text-primary border border-primary/15' : 'bg-destructive/8 text-destructive border border-destructive/15'}`}>
                    {status.message}
                  </div>
                )}
                <Button type="submit" disabled={submitting} className="w-full">
                  {submitting ? <><Loader size={16} className="animate-spin" /> Sending...</> : <><Send size={16} /> Send Message</>}
                </Button>
              </form>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
