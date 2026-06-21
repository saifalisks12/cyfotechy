'use client'

import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FadeIn } from '@/components/ui/fade-in'

export default function CTASection() {
  return (
    <section className="py-28 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-secondary/5 to-accent/5 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />

      {/* Decorative elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary/10 animate-orbit pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-secondary/10 animate-orbit-reverse pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center px-5 sm:px-8 lg:px-10">
        <FadeIn>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/8 text-primary text-xs font-medium mb-6 tracking-wide">
            <Sparkles size={14} />
            Let&apos;s Build Something Great
          </span>
        </FadeIn>

        <FadeIn delay={0.05}>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4 leading-[1.05]">
            Ready to Transform{' '}
            <span className="text-gradient">Your Business</span>?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            Let&apos;s discuss how Cyfotechy can help you leverage AI, technology, research, and strategy
            to achieve your goals.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link href="/contact">
              <Button size="xl" className="glow-primary group relative overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">
                  Schedule a Consultation
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="outline" size="xl" className="border-primary/20 hover:border-primary/40 hover:bg-primary/5">
                View All Services
              </Button>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
