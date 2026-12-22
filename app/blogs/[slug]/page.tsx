import Link from 'next/link'
import { notFound } from 'next/navigation'
import WorldPageShell from '@/app/components/WorldPageShell'
import { blogPosts } from '@/app/data/world'

export function generateStaticParams() {
  return blogPosts.map(post => ({ slug: post.slug }))
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find(p => p.slug === params.slug)
  if (!post) notFound()

  return (
    <WorldPageShell
      label={`${post.tag} · ${post.date} · ${post.readTime}`}
      title={post.title}
      highlight=""
      description={post.excerpt}
      backHref="/blogs"
      backLabel="Back to All Blogs"
    >
      <article className="max-w-3xl space-y-8">
        {post.projectLink && (
          <div className="p-4 rounded-2xl bg-surface border border-border flex items-center justify-between gap-4 flex-wrap">
            <span className="text-sm text-muted">
              Built & deployed live as part of my portfolio ecosystem.
            </span>
            <a
              href={post.projectLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-accent text-white text-xs font-semibold hover:bg-accent/90 transition-colors"
            >
              Visit Live Project ↗
            </a>
          </div>
        )}

        {post.sections.map(sec => (
          <section
            key={sec.heading}
            className="rounded-2xl bg-surface border border-border p-7 space-y-4"
          >
            <h2 className="font-display text-2xl font-bold">{sec.heading}</h2>
            {sec.body.map(para => (
              <p key={para} className="text-muted leading-relaxed text-[15px]">
                {para}
              </p>
            ))}
            {sec.code && (
              <pre className="p-4 rounded-xl bg-bg border border-border overflow-x-auto text-xs font-mono text-text/90">
                <code>{sec.code}</code>
              </pre>
            )}
          </section>
        ))}

        <div className="pt-4 flex items-center justify-between">
          <Link
            href="/blogs"
            className="px-5 py-2.5 rounded-full bg-surface border border-border text-sm hover:border-accent hover:text-accent transition-colors"
          >
            ← More Articles
          </Link>
          <Link
            href="/#contact"
            className="px-5 py-2.5 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors"
          >
            Discuss This Build →
          </Link>
        </div>
      </article>
    </WorldPageShell>
  )
}
