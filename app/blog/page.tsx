'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Calendar, User, ArrowRight } from 'lucide-react'

const blogPosts = [
  {
    id: 1,
    title: 'The Future of Web Development',
    excerpt:
      'Exploring upcoming trends and technologies that will shape web development in the coming years.',
    author: 'Alex Johnson',
    date: 'Dec 15, 2024',
    readTime: '5 min read',
    tags: ['Web Development', 'Technology'],
    slug: 'future-of-web-development',
  },
  {
    id: 2,
    title: 'Design Trends 2025',
    excerpt: 'Discover the latest design trends that are influencing modern digital experiences.',
    author: 'Maria Garcia',
    date: 'Dec 10, 2024',
    readTime: '4 min read',
    tags: ['Design', 'Trends'],
    slug: 'design-trends-2025',
  },
  {
    id: 3,
    title: 'Building Scalable Applications',
    excerpt:
      'Best practices and strategies for building applications that can grow with your business.',
    author: 'David Lee',
    date: 'Dec 5, 2024',
    readTime: '8 min read',
    tags: ['Development', 'Best Practices'],
    slug: 'building-scalable-applications',
  },
  {
    id: 4,
    title: 'User Experience Fundamentals',
    excerpt: 'Understanding the core principles that make digital products intuitive and enjoyable.',
    author: 'Sarah Brown',
    date: 'Nov 28, 2024',
    readTime: '6 min read',
    tags: ['UX', 'Design'],
    slug: 'user-experience-fundamentals',
  },
  {
    id: 5,
    title: 'Maximizing Website Performance',
    excerpt: 'Techniques and tools to optimize your website performance and improve user satisfaction.',
    author: 'Alex Johnson',
    date: 'Nov 20, 2024',
    readTime: '7 min read',
    tags: ['Performance', 'Development'],
    slug: 'maximizing-website-performance',
  },
  {
    id: 6,
    title: 'Digital Strategy for Startups',
    excerpt:
      'A practical guide to developing a digital strategy that aligns with your startup goals.',
    author: 'Maria Garcia',
    date: 'Nov 15, 2024',
    readTime: '5 min read',
    tags: ['Strategy', 'Startups'],
    slug: 'digital-strategy-for-startups',
  },
]

export default function BlogPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <main>
      <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Cyfotechy Blog
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Insights, tips, and trends from our team of creative technologists
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {blogPosts.map((post) => (
              <motion.div key={post.id} variants={itemVariants}>
                <Link href={`/blog/${post.slug}`}>
                  <div className="group bg-card border border-border rounded-lg overflow-hidden h-full hover:shadow-lg hover:border-primary transition-all cursor-pointer flex flex-col">
                    <div className="bg-gradient-to-br from-primary/10 to-accent/10 h-48 flex items-center justify-center overflow-hidden">
                      <div className="text-center opacity-20 group-hover:opacity-30 transition-opacity">
                        <div className="text-6xl font-bold text-primary mb-2">
                          {post.id}
                        </div>
                      </div>
                    </div>

                    <div className="p-6 flex-grow flex flex-col">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-1 bg-primary/10 text-primary rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-muted-foreground text-sm mb-4 flex-grow line-clamp-2">
                        {post.excerpt}
                      </p>

                      <div className="border-t border-border pt-4">
                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <User size={14} />
                              <span>{post.author}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar size={14} />
                              <span>{post.date}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{post.readTime}</span>
                          <span className="text-primary text-sm font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                            Read More
                            <ArrowRight size={14} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}
