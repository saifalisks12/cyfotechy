'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, HelpCircle } from 'lucide-react'
import { FadeIn } from '@/components/ui/fade-in'
import { faqs } from '@/data/faqs'

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background pointer-events-none" />
      <div className="absolute left-1/3 top-0 w-64 h-64 rounded-full bg-secondary/3 blur-[100px] pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center mb-14">
          <span className="inline-block px-3 py-1 rounded-full border border-secondary/15 bg-secondary/5 text-secondary text-xs font-medium mb-4 tracking-wide">
            <HelpCircle size={12} className="inline mr-1" />
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about working with us
          </p>
        </FadeIn>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className={`rounded-xl border transition-all duration-300 ${
                openIndex === i
                  ? 'border-primary/20 bg-primary/3 shadow-[0_0_20px_oklch(0.65_0.22_265_/_0.04)]'
                  : 'border-border/40 bg-card/20 hover:border-border/60 hover:bg-card/40'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-4 text-left transition-colors"
                aria-expanded={openIndex === i}
              >
                <span className={`text-sm font-medium pr-4 ${openIndex === i ? 'text-primary' : ''}`}>
                  {faq.question}
                </span>
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                  openIndex === i
                    ? 'border-primary/30 bg-primary/10'
                    : 'border-border/50'
                }`}>
                  <Plus
                    size={14}
                    className={`transition-transform duration-300 ${
                      openIndex === i ? 'rotate-45 text-primary' : 'text-muted-foreground'
                    }`}
                  />
                </div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4">
                      <div className="w-8 h-px bg-gradient-to-r from-primary/40 to-transparent mb-3" />
                      <p className="text-xs text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
