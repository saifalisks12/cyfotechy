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
    <section className="py-24 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            Our Process
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A proven methodology for delivering exceptional results
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <FadeIn key={step.title} delay={i * 0.08} className="text-center relative">
                {i < steps.length - 1 && (
                  <div className="hidden sm:block absolute top-8 left-[60%] w-[80%] h-px bg-border" aria-hidden="true" />
                )}
                <div className="w-14 h-14 rounded-xl bg-primary/8 flex items-center justify-center mx-auto mb-3">
                  <Icon size={24} className="text-primary" />
                </div>
                <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-bold mb-2.5">
                  {i + 1}
                </div>
                <h3 className="text-sm font-semibold mb-1.5">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed max-w-[200px] mx-auto">{step.description}</p>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
