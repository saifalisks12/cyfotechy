'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Cpu, Microscope, Lightbulb, LineChart, Bot, Globe, BookOpen, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'

const serviceGroups = [
  {
    title: 'AI Services',
    description: 'Custom AI solutions, agents, automation, and LLM applications',
    icon: Bot,
    href: '/services/ai',
    gradient: 'from-primary/20 to-secondary/20',
  },
  {
    title: 'Technology',
    description: 'SaaS, web, mobile, cloud infrastructure, and platform engineering',
    icon: Cpu,
    href: '/services/technology',
    gradient: 'from-secondary/20 to-accent/20',
  },
  {
    title: 'Research',
    description: 'Equity research, market analysis, competitive intelligence, due diligence',
    icon: Microscope,
    href: '/services/research',
    gradient: 'from-accent/20 to-primary/20',
  },
  {
    title: 'Strategy',
    description: 'Product strategy, AI adoption, digital transformation, growth strategy',
    icon: Target,
    href: '/services/strategy',
    gradient: 'from-primary/10 to-accent/10',
  },
]

export default function ServicesOverview() {
  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
          >
            Integrated <span className="text-gradient">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Four pillars working together to deliver comprehensive solutions
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {serviceGroups.map((group, i) => {
            const Icon = group.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={group.href} className="block group">
                  <div className="glass rounded-2xl p-8 h-full hover:bg-muted/30 transition-all duration-300">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${group.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <Icon size={28} className="text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{group.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{group.description}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Learn more <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
