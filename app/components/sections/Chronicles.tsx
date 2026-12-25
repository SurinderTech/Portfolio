'use client'
import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { BlogPost, blogPosts } from '@/app/data/world'

export default function Chronicles() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null)

  return (
    <section id="chronicles" className="py-24 border-t border-[rgba(56,189,248,0.14)]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="section-label mb-3">03 // ENGINEERING CHRONICLES</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em]">
              Research &amp; <span className="gradient-text">Architecture Briefs</span>
            </h2>
          </div>
          <Link
            href="/blogs"
            className="font-mono text-xs text-[#00E5FF] hover:underline"
          >
            Open Full Archive ({blogPosts.length}) →
          </Link>
        </div>

        {/* Editorial Rows (distinct from card grids) */}
        <div className="divide-y divide-[rgba(56,189,248,0.16)] border-y border-[rgba(56,189,248,0.16)]">
          {blogPosts.map((post, idx) => (
            <motion.button
              key={post.slug}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setActivePost(post)}
              className="group w-full text-left py-7 px-3 sm:px-5 hover:bg-[#0E1624]/60 transition-colors grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
            >
              <div className="lg:col-span-3 flex items-center gap-3 font-mono text-[11px]">
                <span className="text-[#00E5FF]">{post.tag}</span>
                <span className="text-[#94A3B8]">•</span>
                <span className="text-[#94A3B8]">{post.readTime}</span>
              </div>

              <div className="lg:col-span-7">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#E2E8F0] group-hover:text-[#00E5FF] transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-[#94A3B8] mt-1.5 line-clamp-2">
                  {post.excerpt}
                </p>
              </div>

              <div className="lg:col-span-2 flex lg:justify-end">
                <span className="font-mono text-xs px-3.5 py-2 rounded-xl border border-[rgba(56,189,248,0.22)] text-[#E2E8F0] group-hover:border-[#00E5FF] group-hover:text-[#00E5FF] transition-colors">
                  Read Brief →
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Distraction-Free Slide-Over Reader Drawer */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-[1050] bg-[#06090F]/80 backdrop-blur-sm flex justify-end"
          >
            <motion.article
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-2xl h-full bg-[#080E1A] border-l border-[rgba(56,189,248,0.24)] p-6 sm:p-10 overflow-y-auto shadow-2xl space-y-7"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#00E5FF]">
                  {activePost.tag} · {activePost.date} · {activePost.readTime}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="w-9 h-9 rounded-full border border-[rgba(56,189,248,0.25)] text-[#94A3B8] hover:text-[#00E5FF] flex items-center justify-center"
                >
                  ✕
                </button>
              </div>

              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#E2E8F0] leading-tight">
                  {activePost.title}
                </h2>
                <p className="text-sm sm:text-base text-[#94A3B8] mt-3 leading-relaxed">
                  {activePost.excerpt}
                </p>
              </div>

              {activePost.projectLink && (
                <div className="p-4 rounded-2xl glass-panel flex items-center justify-between gap-4 flex-wrap">
                  <span className="font-mono text-xs text-[#94A3B8]">
                    Deployed Production System
                  </span>
                  <a
                    href={activePost.projectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-[#00E5FF] text-[#06090F] font-mono text-xs font-bold"
                  >
                    Open Live App ↗
                  </a>
                </div>
              )}

              <div className="space-y-6">
                {activePost.sections.map(sec => (
                  <div
                    key={sec.heading}
                    className="p-5 rounded-2xl bg-[#06090F]/80 border border-[rgba(56,189,248,0.16)] space-y-3"
                  >
                    <h3 className="font-display text-xl font-bold text-[#E2E8F0]">
                      {sec.heading}
                    </h3>
                    {sec.body.map(p => (
                      <p key={p} className="text-sm text-[#94A3B8] leading-relaxed">
                        {p}
                      </p>
                    ))}
                    {sec.code && (
                      <pre className="p-4 rounded-xl bg-[#0B1322] border border-[rgba(56,189,248,0.2)] font-mono text-xs text-[#00E5FF] overflow-x-auto">
                        <code>{sec.code}</code>
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
