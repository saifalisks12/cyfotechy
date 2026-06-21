'use client'

import { Target, Lightbulb, Heart, Globe } from 'lucide-react'
import { FadeIn } from '@/components/ui/fade-in'
import { siteConfig } from '@/data/site'
import { teamMembers } from '@/data/team'

const values = [
  { icon: Lightbulb, title: 'Innovation', description: 'Pushing boundaries with cutting-edge AI and technology.' },
  { icon: Heart, title: 'Excellence', description: 'Uncompromising quality in every solution we deliver.' },
  { icon: Globe, title: 'Partnership', description: 'Deep collaboration with clients for lasting impact.' },
  { icon: Target, title: 'Results', description: 'Measurable business outcomes driven by data and strategy.' },
]

export default function AboutPage() {
  return (
    <main>
      <section className="pt-28 pb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <FadeIn className="text-center mb-14">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">About {siteConfig.name}</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We are a team of AI researchers, engineers, analysts, and strategists dedicated to transforming how businesses leverage technology.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <FadeIn direction="left">
              <h2 className="text-2xl font-bold mb-4">Our Story</h2>
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                Founded in 2015, {siteConfig.name} emerged at the intersection of artificial intelligence, financial research, and technology innovation. What started as a boutique AI consulting firm has grown into a comprehensive technology and research partner for organizations worldwide.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Today, we combine deep expertise in AI, equity research, software engineering, and strategic advisory to deliver solutions that drive real business impact.
              </p>
            </FadeIn>
            <FadeIn direction="right">
              <div className="grid grid-cols-2 gap-3">
                {siteConfig.stats.map((stat) => (
                  <div key={stat.label} className="p-5 rounded-xl border border-border/60 bg-card text-center">
                    <p className="text-2xl font-bold text-foreground">{stat.number}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <FadeIn className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">Our Values</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <FadeIn key={v.title} delay={i * 0.1}>
                  <div className="p-6 rounded-xl border border-border/60 bg-card text-center h-full">
                    <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center mx-auto mb-3">
                      <Icon size={20} className="text-primary" />
                    </div>
                    <h3 className="text-sm font-semibold mb-1.5">{v.title}</h3>
                    <p className="text-xs text-muted-foreground">{v.description}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <FadeIn className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">Leadership Team</h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {teamMembers.map((m, i) => (
              <FadeIn key={m.id} delay={i * 0.1}>
                <div className="p-6 rounded-xl border border-border/60 bg-card text-center h-full">
                  <div className="w-16 h-16 rounded-full bg-primary/8 mx-auto mb-3 flex items-center justify-center">
                    <span className="text-lg font-bold text-primary">{m.initials}</span>
                  </div>
                  <h3 className="text-sm font-semibold mb-0.5">{m.name}</h3>
                  <p className="text-xs text-primary font-medium mb-2">{m.role}</p>
                  <p className="text-xs text-muted-foreground">{m.bio}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
