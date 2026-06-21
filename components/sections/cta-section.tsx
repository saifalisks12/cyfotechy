'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FadeIn } from '@/components/ui/fade-in'

export default function CTASection() {
  return (
    <section className="py-24 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/4 via-secondary/4 to-accent/4 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center px-5 sm:px-8 lg:px-10">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Let&apos;s discuss how Cyfotechy can help you leverage AI, technology, research, and strategy
            to achieve your goals.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact">
              <Button size="xl">
                Schedule a Consultation
                <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="outline" size="xl">
                View All Services
              </Button>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
