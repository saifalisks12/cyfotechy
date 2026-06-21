'use client'

import Link from 'next/link'
import { ArrowRight, Bot, Cpu, Microscope, Target } from 'lucide-react'
import { FadeIn } from '@/components/ui/fade-in'
import { services } from '@/data/services'

const icons = { ai: Bot, technology: Cpu, research: Microscope, strategy: Target } as const

export default function ServicesPage() {
  return (
    <main>
      <section className="pt-28 pb-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <FadeIn className="text-center mb-14">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">Our Services</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">Comprehensive AI, technology, research, and strategy solutions for forward-thinking organizations.</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((service, i) => {
              const Icon = icons[service.category]
              return (
                <FadeIn key={service.id} delay={i * 0.1}>
                  <Link href={`/services/${service.slug}`} className="block group">
                    <div className="p-7 rounded-xl border border-border/60 bg-card hover:border-border hover:shadow-sm transition-all duration-200 h-full">
                      <div className="w-12 h-12 rounded-lg bg-primary/8 flex items-center justify-center mb-4 group-hover:bg-primary/12 transition-colors">
                        <Icon size={24} className="text-primary" />
                      </div>
                      <h2 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">{service.title}</h2>
                      <p className="text-sm text-muted-foreground mb-4">{service.shortDescription}</p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                        Learn more <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
