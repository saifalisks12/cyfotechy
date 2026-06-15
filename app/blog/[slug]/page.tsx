import Link from 'next/link'
import { Calendar, User, ArrowLeft } from 'lucide-react'

type Props = {
  params: Promise<{
    slug: string
  }>
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params

  return (
    <main>
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity mb-6"
          >
            <ArrowLeft size={20} />
            Back to Blog
          </Link>

          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Blog Post: {slug}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <User size={18} />
              <span>By Author Name</span>
            </div>

            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>Published on Date</span>
            </div>

            <span>5 min read</span>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg h-96 flex items-center justify-center mb-12">
            <p className="text-muted-foreground">Featured Image</p>
          </div>

          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              This is a blog post template. In a production environment, this
              content would be fetched from your Sanity CMS and dynamically
              rendered based on the slug parameter.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">
              Introduction
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">
              Main Content
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-4">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>

            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-6">
              <li>Point one about the topic</li>
              <li>Point two about the topic</li>
              <li>Point three about the topic</li>
              <li>Point four about the topic</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">
              Conclusion
            </h2>

            <p className="text-muted-foreground leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt mollit
              anim id est laborum.
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity font-semibold"
            >
              <ArrowLeft size={20} />
              Back to Blog
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}