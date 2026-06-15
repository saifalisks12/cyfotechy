'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  { question: 'What AI services does Cyfotechy offer?', answer: 'We offer comprehensive AI services including AI consulting, custom AI agent development, RAG systems, LLM applications, workflow automation, and AI product development.' },
  { question: 'How does Cyfotechy approach equity research?', answer: 'Our equity research combines traditional fundamental analysis with AI-powered data processing, natural language processing of earnings calls, and predictive analytics for comprehensive market intelligence.' },
  { question: 'What industries do you serve?', answer: 'We serve a wide range of industries including finance, healthcare, technology, manufacturing, and professional services, with tailored solutions for each sector.' },
  { question: 'How long does a typical project take?', answer: 'Project timelines vary based on scope. AI consulting engagements typically take 2-4 weeks, while full implementation projects range from 2-6 months.' },
  { question: 'Do you offer ongoing support?', answer: 'Yes, we provide ongoing support, maintenance, and optimization services for all our solutions, ensuring they continue to deliver value over time.' },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/20">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
          >
            Frequently Asked <span className="text-gradient">Questions</span>
          </motion.h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/30 transition-colors"
              >
                <span className="font-medium pr-4">{faq.question}</span>
                {openIndex === i ? <Minus size={18} className="text-primary flex-shrink-0" /> : <Plus size={18} className="text-primary flex-shrink-0" />}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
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
