'use client'

import { motion } from 'framer-motion'
import { Target, Lightbulb, Heart, Globe, Linkedin, Twitter } from 'lucide-react'

const values = [
  { icon: Lightbulb, title: 'Innovation', description: 'Pushing boundaries with cutting-edge AI and technology.' },
  { icon: Heart, title: 'Excellence', description: 'Uncompromising quality in every solution we deliver.' },
  { icon: Globe, title: 'Partnership', description: 'Deep collaboration with clients for lasting impact.' },
  { icon: Target, title: 'Results', description: 'Measurable business outcomes driven by data and strategy.' },
]

const team = [
  { name: 'Alex Chen', role: 'CEO & Founder', bio: 'Former AI research scientist with 15+ years in technology and strategy.' },
  { name: 'Maria Santos', role: 'CTO', bio: 'Expert in AI/ML architecture, distributed systems, and platform engineering.' },
  { name: 'James Wilson', role: 'Head of Research', bio: 'CFA charterholder with deep expertise in equity research and market analysis.' },
  { name: 'Priya Patel', role: 'Design Director', bio: 'Award-winning designer specializing in AI product experiences.' },
]

export default function AboutPage() {
  return (
    <main>
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">About <span className="text-gradient">Cyfotechy</span></h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">We are a team of AI researchers, engineers, analysts, and strategists dedicated to transforming how businesses leverage technology.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">Founded in 2015, Cyfotechy emerged at the intersection of artificial intelligence, financial research, and technology innovation. What started as a boutique AI consulting firm has grown into a comprehensive technology and research partner for organizations worldwide.</p>
              <p className="text-muted-foreground leading-relaxed">Today, we combine deep expertise in AI, equity research, software engineering, and strategic advisory to deliver solutions that drive real business impact.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid grid-cols-2 gap-4">
              {[['150+', 'Projects'], ['50+', 'AI Solutions'], ['12+', 'Years'], ['98%', 'Satisfaction']].map(([num, label]) => (
                <div key={label} className="glass rounded-2xl p-6 text-center">
                  <p className="text-3xl font-bold text-gradient">{num}</p>
                  <p className="text-sm text-muted-foreground">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our <span className="text-gradient">Values</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <div className="glass rounded-2xl p-6 text-center h-full">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto mb-4">
                      <Icon size={24} className="text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{v.title}</h3>
                    <p className="text-sm text-muted-foreground">{v.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Leadership <span className="text-gradient">Team</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="glass rounded-2xl p-6 text-center h-full">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">{m.name[0]}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{m.name}</h3>
                  <p className="text-sm text-primary font-medium mb-3">{m.role}</p>
                  <p className="text-sm text-muted-foreground">{m.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
