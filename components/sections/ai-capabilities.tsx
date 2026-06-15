'use client'

import { motion } from 'framer-motion'
import { Brain, Bot, Workflow, Search, LineChart, MessageSquare, Building2, Shield } from 'lucide-react'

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
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-muted/20" />
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
          >
            AI <span className="text-gradient">Capabilities</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            End-to-end AI solutions from strategy through implementation
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {capabilities.map((cap, i) => {
            const Icon = cap.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group relative"
              >
                <div className="glass rounded-2xl p-6 h-full hover:bg-muted/30 transition-colors cursor-default">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{cap.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cap.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
