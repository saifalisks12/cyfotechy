'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Bot } from 'lucide-react'
import { Button } from '@/components/ui/button'

const features = [
    { title: 'AI Consulting', description: 'Strategic guidance on AI adoption, technology selection, and implementation roadmaps.' },
    { title: 'AI Agents', description: 'Autonomous AI agents for workflow automation, data processing, and complex task execution.' },
    { title: 'LLM Applications', description: 'Custom applications powered by large language models for your specific use cases.' },
    { title: 'RAG Systems', description: 'Retrieval-augmented generation systems that connect LLMs to your enterprise knowledge.' },
    { title: 'AI Automation', description: 'End-to-end business process automation using AI and machine learning.' },
    { title: 'AI Product Development', description: 'Full-cycle AI product development from concept to deployment.' }
]

export default function AIServicesPage() {
  return (
    <main>
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6">
              <Bot size={28} className="text-primary" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              <span className="text-gradient">AI Services</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl">Custom AI solutions, intelligent agents, LLM applications, and automation.</p>
            <div className="flex gap-4">
              <Link href="/contact"><Button size="lg">Get Started <ArrowRight size={18} /></Button></Link>
              <Link href="/services"><Button variant="outline" size="lg">All Services</Button></Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our <span className="text-gradient">Capabilities</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className="glass rounded-2xl p-6 h-full">
                  <div className="flex items-start gap-4">
                    <CheckCircle size={20} className="text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">{f.title}</h3>
                      <p className="text-sm text-muted-foreground">{f.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">Let&apos;s discuss how our ai services can help your organization achieve its goals.</p>
            <Link href="/contact"><Button size="xl">Schedule a Consultation <ArrowRight size={18} /></Button></Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
