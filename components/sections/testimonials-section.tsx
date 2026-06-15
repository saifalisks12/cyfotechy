'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    author: 'Sarah Chen',
    role: 'CTO',
    company: 'TechVenture Capital',
    content: "Cyfotechy's AI solutions transformed our investment research pipeline. Their equity research reports are comprehensive and their AI agents saved us hundreds of hours.",
    rating: 5,
  },
  {
    author: 'James Rodriguez',
    role: 'CEO',
    company: 'DataFlow Analytics',
    content: 'The RAG system they built for our knowledge base is exceptional. Cyfotechy combines deep technical expertise with practical business acumen.',
    rating: 5,
  },
  {
    author: 'Dr. Emily Watson',
    role: 'Head of Research',
    company: 'Global Markets Institute',
    content: 'Their market analysis and competitive intelligence services are world-class. Cyfotechy is our go-to partner for research and AI strategy.',
    rating: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
          >
            Trusted by <span className="text-gradient">Industry Leaders</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="glass rounded-2xl p-8 h-full flex flex-col relative">
                <Quote size={24} className="text-primary/20 absolute top-6 right-6" />
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} className="fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 flex-grow leading-relaxed">"{t.content}"</p>
                <div>
                  <p className="font-semibold">{t.author}</p>
                  <p className="text-sm text-muted-foreground">{t.role}, {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
