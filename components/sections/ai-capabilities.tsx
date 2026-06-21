'use client'

import { Brain, Bot, Workflow, Search, LineChart, MessageSquare, Building2, Shield } from 'lucide-react'
import { FadeIn } from '@/components/ui/fade-in'
import { TiltCard } from '@/components/ui/tilt-card'

const capabilities = [
  { icon: Brain, title: 'AI Consulting', description: 'Strategic AI adoption and implementation roadmaps for enterprises.' },
  { icon: Bot, title: 'AI Agents', description: 'Autonomous AI agents for workflow automation and task execution.' },
  { icon: Workflow, title: 'AI Automation', description: 'End-to-end business process automation powered by AI.' },
  { icon: Search, title: 'RAG Systems', description: 'Retrieval-augmented generation for enterprise knowledge bases.' },
  { icon: MessageSquare, title: 'LLM Applications', description: 'Custom LLM-powered applications and chatbots.' },
  { icon: LineChart, title: 'Business Intelligence', description: 'AI-driven analytics and data strategy for informed decisions.' },
  { icon: Building2, title: 'Equity Research', description: 'Deep-dive equity research reports and market analysis.' },
  { icon: Shield, title: 'AI Strategy', description: 'Comprehensive AI strategy and digital transformation.' },
]

export default function AICapabilities() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-72 h-72 rounded-full bg-primary/3 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-secondary/3 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center mb-14">
          <span className="inline-block px-3 py-1 rounded-full border border-primary/15 bg-primary/5 text-primary text-xs font-medium mb-4 tracking-wide">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
            AI <span className="text-gradient">Capabilities</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            End-to-end AI solutions from strategy through implementation
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {capabilities.map((cap, i) => {
            const Icon = cap.icon
            return (
              <FadeIn key={cap.title} delay={i * 0.05}>
                <TiltCard className="group h-full">
                  <div className="relative p-5 rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm h-full glow-on-hover transition-all duration-300">
                    {/* Icon with animated glow */}
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/15 to-secondary/15 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={20} className="text-primary" />
                    </div>
                    <h3 className="text-sm font-semibold mb-1.5 group-hover:text-primary transition-colors">
                      {cap.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {cap.description}
                    </p>
                    {/* Corner accent */}
                    <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden rounded-bl-xl opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute -top-3 -right-3 w-6 h-6 bg-primary/20 rotate-45" />
                    </div>
                  </div>
                </TiltCard>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
