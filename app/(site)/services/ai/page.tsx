'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle, Bot, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FadeIn } from '@/components/ui/fade-in'
import { services } from '@/data/services'

export default function AIServicesPage() {
  const service = services.find((s) => s.slug === 'ai')!

  return (
    <main>
      <section className="pt-28 pb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft size={14} /> All Services
          </Link>
          <FadeIn>
            <div className="max-w-3xl">
              <div className="w-12 h-12 rounded-lg bg-primary/8 flex items-center justify-center mb-5">
                <Bot size={24} className="text-primary" />
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                {service.title}
              </h1>
              <p className="text-base text-muted-foreground mb-7 max-w-xl">
                {service.description}
              </p>
              <div className="flex gap-3">
                <Link href="/contact">
                  <Button size="lg">
                    Get Started <ArrowRight size={18} />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="lg">
                    All Services
                  </Button>
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {service.features && (
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <FadeIn className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                Our Capabilities
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.features.map((f, i) => (
                <FadeIn key={f.title} delay={i * 0.04}>
                  <div className="p-5 rounded-xl border border-border/60 bg-card h-full flex items-start gap-3">
                    <CheckCircle size={18} className="text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-sm font-semibold mb-0.5">{f.title}</h3>
                      <p className="text-xs text-muted-foreground">{f.description}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.process && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <FadeIn className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                Our Process
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.process.map((step) => (
                <FadeIn key={step.step} delay={step.step * 0.08}>
                  <div className="text-center">
                    <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center mx-auto mb-3">
                      <span className="text-primary font-bold text-sm">{step.step}</span>
                    </div>
                    <h3 className="text-sm font-semibold mb-1.5">{step.title}</h3>
                    <p className="text-xs text-muted-foreground">{step.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">Ready to Get Started?</h2>
            <p className="text-muted-foreground mb-7 max-w-md mx-auto">
              Let&apos;s discuss how our AI services can help your organization achieve its goals.
            </p>
            <Link href="/contact">
              <Button size="xl">
                Schedule a Consultation <ArrowRight size={18} />
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
