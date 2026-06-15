'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Bot, Cpu, Microscope, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'

const categories = [
  { icon: Bot, title: 'AI Services', desc: 'Custom AI solutions, agents, LLM apps, and automation.', href: '/services/ai', gradient: 'from-primary/20 to-secondary/20' },
  { icon: Cpu, title: 'Technology', desc: 'SaaS, web/mobile apps, cloud, and platform engineering.', href: '/services/technology', gradient: 'from-secondary/20 to-accent/20' },
  { icon: Microscope, title: 'Research', desc: 'Equity research, market analysis, and intelligence.', href: '/services/research', gradient: 'from-accent/20 to-primary/20' },
  { icon: Target, title: 'Strategy', desc: 'Product strategy, AI adoption, digital transformation.', href: '/services/strategy', gradient: 'from-primary/10 to-accent/10' },
]

export default function ServicesPage() {
  return (
    <main>
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">Our <span className="text-gradient">Services</span></h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Comprehensive AI, technology, research, and strategy solutions for forward-thinking organizations.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat, i) => {
              const Icon = cat.icon
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <Link href={cat.href} className="block group">
                    <div className="glass rounded-2xl p-8 h-full hover:bg-muted/30 transition-all">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                        <Icon size={28} className="text-primary" />
                      </div>
                      <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{cat.title}</h2>
                      <p className="text-muted-foreground mb-6">{cat.desc}</p>
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">Learn more <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></span>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
