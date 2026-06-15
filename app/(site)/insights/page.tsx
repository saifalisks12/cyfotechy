'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, User, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const posts = [
  { slug: 'future-of-ai-agents', title: 'The Future of AI Agents in Enterprise', excerpt: 'How autonomous AI agents are transforming business operations and decision-making.', author: 'Alex Chen', date: 'Dec 15, 2024', category: 'AI', readTime: '5 min' },
  { slug: 'equity-research-ai', title: 'How AI is Transforming Equity Research', excerpt: 'Machine learning and NLP are revolutionizing how investment research is conducted.', author: 'James Wilson', date: 'Dec 10, 2024', category: 'Research', readTime: '7 min' },
  { slug: 'rag-systems-guide', title: 'Building Effective RAG Systems: A Practical Guide', excerpt: 'Best practices for implementing retrieval-augmented generation in your organization.', author: 'Maria Santos', date: 'Dec 5, 2024', category: 'AI', readTime: '8 min' },
  { slug: 'market-analysis-2025', title: 'Market Analysis 2025: Key Trends and Opportunities', excerpt: 'Comprehensive analysis of emerging market trends shaping the business landscape.', author: 'James Wilson', date: 'Nov 28, 2024', category: 'Research', readTime: '6 min' },
  { slug: 'ai-strategy-framework', title: 'A Framework for Enterprise AI Strategy', excerpt: 'How to develop and execute an effective AI strategy for your organization.', author: 'Alex Chen', date: 'Nov 20, 2024', category: 'Strategy', readTime: '10 min' },
  { slug: 'building-ai-products', title: 'From Concept to Launch: Building AI Products', excerpt: 'A comprehensive guide to the AI product development lifecycle.', author: 'Priya Patel', date: 'Nov 15, 2024', category: 'Technology', readTime: '6 min' },
]

export default function InsightsPage() {
  return (
    <main>
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">Insights & <span className="text-gradient">Research</span></h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Expert analysis, research, and perspectives on AI, technology, markets, and strategy.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <motion.div key={post.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Link href={`/insights/${post.slug}`} className="block group">
                  <div className="glass rounded-2xl overflow-hidden h-full hover:bg-muted/30 transition-all">
                    <div className="p-6 flex flex-col h-full">
                      <Badge variant="primary" className="mb-3 self-start">{post.category}</Badge>
                      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 flex-grow line-clamp-2">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                          <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                        </div>
                        <span className="text-primary font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">Read <ArrowRight size={14} /></span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
