'use client'

import { Star } from 'lucide-react'
import { FadeIn } from '@/components/ui/fade-in'
import { testimonials } from '@/data/testimonials'

export default function TestimonialsSection() {
  return (
    <section className="py-24 sm:py-28 bg-muted/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            Trusted by Industry Leaders
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            What our clients say about working with us
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.filter(t => t.featured).map((t, i) => (
            <FadeIn key={t.id} delay={i * 0.1}>
              <blockquote className="relative p-6 rounded-xl border border-border/60 bg-card h-full flex flex-col">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating ?? 5 }).map((_, j) => (
                    <Star key={j} size={14} className="fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-5 flex-grow leading-relaxed">&ldquo;{t.content}&rdquo;</p>
                <footer>
                  <cite className="not-italic text-sm font-semibold">{t.author}</cite>
                  {t.role && t.company && (
                    <p className="text-xs text-muted-foreground mt-0.5">{t.role}, {t.company}</p>
                  )}
                </footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
