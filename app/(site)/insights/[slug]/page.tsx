import Link from 'next/link'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { notFound } from 'next/navigation'
import { blogPosts } from '@/data/blog-posts'

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    notFound()
  }

  return (
    <main>
      <section className="pt-28 pb-16">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft size={14} /> Back to Insights
          </Link>

          <article>
            {post.categories?.[0] && (
              <Badge variant="primary" className="mb-3">{post.categories[0]}</Badge>
            )}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-4">{post.title}</h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mb-6 pb-6 border-b border-border/60">
              {post.author && (
                <span className="flex items-center gap-1.5">
                  {post.author.name}
                  {post.author.role && <span className="opacity-60">&middot; {post.author.role}</span>}
                </span>
              )}
              {post.publishedAt && (
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} /> {formatDate(post.publishedAt)}
                </span>
              )}
              {post.readTime && (
                <span className="flex items-center gap-1.5">
                  <Clock size={14} /> {post.readTime} read
                </span>
              )}
            </div>

            {post.content ? (
              <div
                className="text-sm text-foreground/80 leading-relaxed [&_h2]:text-lg [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-3 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:space-y-1.5 [&_li]:text-muted-foreground [&_strong]:font-semibold"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            ) : (
              <p className="text-sm text-muted-foreground">Full article content coming soon.</p>
            )}
          </article>
        </div>
      </section>
    </main>
  )
}
