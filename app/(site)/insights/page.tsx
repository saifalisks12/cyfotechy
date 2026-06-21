'use client'

import Link from 'next/link'
import { Calendar, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { FadeIn } from '@/components/ui/fade-in'
import { blogPosts } from '@/data/blog-posts'

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function InsightsPage() {
  return (
    <main>
      <section className="pt-28 pb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <FadeIn className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">Insights & Research</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">Expert analysis, research, and perspectives on AI, technology, markets, and strategy.</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {blogPosts.map((post, i) => (
              <FadeIn key={post.id} delay={i * 0.05}>
                <Link href={`/insights/${post.slug}`} className="block group h-full">
                  <div className="p-6 rounded-xl border border-border/60 bg-card hover:border-border hover:shadow-sm transition-all duration-200 h-full flex flex-col">
                    {post.categories?.[0] && (
                      <Badge variant="primary" className="mb-3 self-start">{post.categories[0]}</Badge>
                    )}
                    <h3 className="text-sm font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                    {post.excerpt && (
                      <p className="text-xs text-muted-foreground mb-4 flex-grow line-clamp-2">{post.excerpt}</p>
                    )}
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border/60">
                      <div className="flex items-center gap-3">
                        {post.author && <span>{post.author.name}</span>}
                        {post.publishedAt && (
                          <span className="flex items-center gap-1"><Calendar size={12} /> {formatDate(post.publishedAt)}</span>
                        )}
                      </div>
                      <span className="text-primary font-medium group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-0.5">
                        Read <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
