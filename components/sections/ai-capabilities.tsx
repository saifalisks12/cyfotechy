'use client'

import { motion } from 'framer-motion'
import { Brain, Bot, Workflow, Search, LineChart, MessageSquare, Building2, Shield } from 'lucide-react'
import { FadeIn } from '@/components/ui/fade-in'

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
    <section className="py-24 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-muted/20 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            AI Capabilities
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
                <div className="relative p-5 rounded-xl border border-border/60 bg-card hover:border-border hover:shadow-sm transition-all duration-200 h-full">
                  <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center mb-3">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold mb-1.5">{cap.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{cap.description}</p>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
