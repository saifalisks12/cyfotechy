'use client'

import Link from 'next/link'
import { ArrowRight, Bot, Cpu, Microscope, Target, Sparkles } from 'lucide-react'
import { FadeIn } from '@/components/ui/fade-in'

const serviceData = [
  { id: 'ai', title: 'AI Services', desc: 'Custom AI solutions, intelligent agents, LLM applications, and automation.', icon: Bot, features: ['AI Agents', 'RAG Systems', 'LLM Apps', 'Automation'], gradient: 'from-primary/20 via-primary/5 to-transparent' },
  { id: 'technology', title: 'Technology', desc: 'SaaS, web applications, mobile apps, cloud infrastructure, and platform engineering.', icon: Cpu, features: ['SaaS', 'Web Apps', 'Cloud', 'Platforms'], gradient: 'from-secondary/20 via-secondary/5 to-transparent' },
  { id: 'research', title: 'Research', desc: 'Equity research, market analysis, competitive intelligence, and due diligence.', icon: Microscope, features: ['Equity Research', 'Market Analysis', 'Intelligence', 'Modeling'], gradient: 'from-accent/15 via-accent/5 to-transparent' },
  { id: 'strategy', title: 'Strategy', desc: 'Product strategy, AI adoption, digital transformation, and growth strategy.', icon: Target, features: ['AI Strategy', 'Digital Transform', 'Growth', 'Roadmaps'], gradient: 'from-primary/15 via-secondary/10 to-transparent' },
]

export default function ServicesOverview() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center mb-14">
          <span className="inline-block px-3 py-1 rounded-full border border-secondary/15 bg-secondary/5 text-secondary text-xs font-medium mb-4 tracking-wide">
            <Sparkles size={12} className="inline mr-1" />
            Our Pillars
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
            Integrated <span className="text-gradient">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Four pillars working together to deliver comprehensive solutions
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {serviceData.map((svc, i) => {
            const Icon = svc.icon
            return (
              <FadeIn key={svc.id} delay={i * 0.1}>
                <Link href={`/services/${svc.id}`} className="block group perspective-[1000px]">
                  <div className="relative p-7 rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm h-full transition-all duration-500 hover:border-primary/20 hover:shadow-[0_0_40px_oklch(0.65_0.22_265_/_0.06)] overflow-hidden">
                    {/* Gradient background on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${svc.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                    {/* Animated shimmer line */}
                    <div className="absolute top-0 left-[-100%] w-full h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent group-hover:left-[100%] transition-all duration-1000 ease-in-out pointer-events-none" />

                    <div className="relative z-10">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300">
                        <Icon size={24} className="text-primary group-hover:text-primary transition-colors" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">{svc.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{svc.desc}</p>

                      {/* Feature tags */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {svc.features.map((f) => (
                          <span key={f} className="px-2 py-0.5 rounded-md bg-muted/50 text-[10px] text-muted-foreground border border-border/30">
                            {f}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary group-hover:gap-2.5 transition-all">
                        Learn more <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
