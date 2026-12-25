'use client'
import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import WorldPageShell from '@/app/components/WorldPageShell'
import { blogPosts } from '@/app/data/world'

const tags = ['All', 'AGENTIC ARCHITECTURE', 'SYSTEMS DESIGN', 'FOUNDER NOTES'] as const

export default function BlogsPage() {
  const [selectedTag, setSelectedTag] = useState<(typeof tags)[number]>('All')

  const filtered =
    selectedTag === 'All'
      ? blogPosts
      : blogPosts.filter(p => p.tag === selectedTag)

  return (
    <WorldPageShell
      label="MY WORLD · WRITING"
      title="Blogs I"
      highlight="Write"
      description="Engineering notes, architecture deep-dives, and real lessons learned while building AI agents, web apps, and automation pipelines."
    >
      <div className="flex flex-wrap gap-2 mb-10">
        {tags.map(tag => (
          <button
            key={tag}
            type="button"
            onClick={() => setSelectedTag(tag)}
            className={`px-4 py-2 rounded-full text-xs font-mono border transition-all ${
              selectedTag === tag
                ? 'bg-accent text-[#06090F] border-accent'
                : 'bg-surface text-muted border-border hover:text-text'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((post, i) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="service-card rounded-2xl border border-border bg-surface p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-bg border border-border text-accent">
                  {post.tag}
                </span>
                <span className="text-xs font-mono text-muted">
                  {post.date} · {post.readTime}
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold leading-snug mb-3">
                <Link
                  href={`/blogs/${post.slug}`}
                  className="hover:text-accent transition-colors"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="text-sm text-muted leading-relaxed mb-6">
                {post.excerpt}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border/60">
              <Link
                href={`/blogs/${post.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-text hover:text-accent transition-colors"
              >
                Read Article →
              </Link>
              {post.projectLink && (
                <a
                  href={post.projectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-muted hover:text-text transition-colors"
                >
                  Live Project ↗
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </WorldPageShell>
  )
}
