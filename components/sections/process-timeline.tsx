'use client'

import { Search, Lightbulb, Code, Rocket, BarChart3 } from 'lucide-react'
import { FadeIn } from '@/components/ui/fade-in'

const steps = [
  { icon: Search, title: 'Discover', description: 'Deep dive into your business, challenges, and opportunities.' },
  { icon: Lightbulb, title: 'Strategize', description: 'Data-driven strategy development and solution architecture.' },
  { icon: Code, title: 'Build', description: 'Rapid development and deployment using cutting-edge technologies.' },
  { icon: Rocket, title: 'Launch', description: 'Seamless deployment, integration, and go-live support.' },
  { icon: BarChart3, title: 'Optimize', description: 'Continuous monitoring, optimization, and iteration.' },
]

export default function ProcessTimeline() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center mb-14">
          <span className="inline-block px-3 py-1 rounded-full border border-primary/15 bg-primary/5 text-primary text-xs font-medium mb-4 tracking-wide">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
            Our <span className="text-gradient">Process</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A proven methodology for delivering exceptional results
          </p>
        </FadeIn>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-px bg-gradient-to-r from-primary/30 via-secondary/30 to-accent/30" aria-hidden="true" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <FadeIn key={step.title} delay={i * 0.1} className="text-center relative group">
                  {/* Step number */}
                  <div className="relative mx-auto mb-4 w-16 h-16">
                    {/* Outer ring */}
                    <div className="absolute inset-0 rounded-2xl border border-primary/20 group-hover:border-primary/40 transition-colors duration-300" />
                    {/* Icon container */}
                    <div className="absolute inset-[3px] rounded-[13px] bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300">
                      <Icon size={24} className="text-primary/80 group-hover:text-primary transition-colors" />
                    </div>
                    {/* Step number badge */}
                    <div className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center shadow-lg shadow-primary/20">
                      {i + 1}
                    </div>
                  </div>

                  <h3 className="text-sm font-semibold mb-1.5 group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-[180px] mx-auto">{step.description}</p>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
