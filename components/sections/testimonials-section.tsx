'use client'

import { Star, Quote } from 'lucide-react'
import { FadeIn } from '@/components/ui/fade-in'
import { testimonials } from '@/data/testimonials'

export default function TestimonialsSection() {
  return (
    <section className="py-28 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background pointer-events-none" />
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-accent/3 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-primary/3 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center mb-14">
          <span className="inline-block px-3 py-1 rounded-full border border-accent/15 bg-accent/5 text-accent text-xs font-medium mb-4 tracking-wide">
            Client Success
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
            Trusted by <span className="text-gradient-accent">Industry Leaders</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            What our clients say about working with us
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.filter(t => t.featured).map((t, i) => (
            <FadeIn key={t.id} delay={i * 0.1}>
              <blockquote className="group relative p-6 rounded-xl border border-border/40 bg-card/30 backdrop-blur-sm h-full flex flex-col hover:border-accent/20 hover:bg-card/50 transition-all duration-300 hover:shadow-[0_0_30px_oklch(0.7_0.18_45_/_0.04)]">
                {/* Decorative quote mark */}
                <Quote size={32} className="absolute top-4 right-4 text-accent/10 group-hover:text-accent/20 transition-colors" />

                <div className="flex gap-0.5 mb-3 relative">
                  {Array.from({ length: t.rating ?? 5 }).map((_, j) => (
                    <Star key={j} size={14} className="fill-accent text-accent" />
                  ))}
                </div>

                <p className="text-sm text-foreground/80 mb-5 flex-grow leading-relaxed relative">&ldquo;{t.content}&rdquo;</p>

                <footer className="relative">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                      <span className="text-xs font-bold text-accent">{t.author.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <div>
                      <cite className="not-italic text-sm font-semibold text-foreground">{t.author}</cite>
                      {t.role && t.company && (
                        <p className="text-xs text-muted-foreground">{t.role}, {t.company}</p>
                      )}
                    </div>
                  </div>
                </footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
