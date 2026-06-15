import Link from 'next/link'
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  return (
    <main>
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Link href="/insights" className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity mb-8">
            <ArrowLeft size={20} /> Back to Insights
          </Link>
          <Badge variant="primary" className="mb-4">AI</Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">Insight: {slug.replace(/-/g, ' ')}</h1>
          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-8 pb-8 border-b border-border">
            <span className="flex items-center gap-2"><User size={16} /> Author Name</span>
            <span className="flex items-center gap-2"><Calendar size={16} /> December 15, 2024</span>
            <span className="flex items-center gap-2"><Clock size={16} /> 5 min read</span>
          </div>
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-lg leading-relaxed mb-6">This is a sample insight article. In production, content would be fetched from Sanity CMS.</p>
            <p className="text-muted-foreground leading-relaxed mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Key Insights</h2>
            <ul className="space-y-2 text-muted-foreground mb-6">
              <li>Insight one about the topic</li>
              <li>Insight two about the topic</li>
              <li>Insight three about the topic</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
