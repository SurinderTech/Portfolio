'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import WorldPageShell from '@/app/components/WorldPageShell'
import { BookCoverArt, BookInteractiveDiagram } from '@/app/components/BookVisuals'
import { booksList } from '@/app/data/world'

export default function BooksPage() {
  const [selectedId, setSelectedId] = useState(booksList[0].id)
  const activeBook = booksList.find(b => b.id === selectedId) || booksList[0]

  return (
    <WorldPageShell
      label="MY WORLD · VISUAL BOOKSHELF"
      title="Books That"
      highlight="Built My Mind"
      description="Step visually through the 5 books that shaped my habits, 5 AM discipline, clarity, wealth thinking, and 0-to-1 builder vision. Click any book cover to walk through its visual story."
    >
      {/* Visual 3D-tilted Bookshelf Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 mb-12">
        {booksList.map((book, i) => {
          const isSelected = book.id === activeBook.id
          return (
            <motion.button
              key={book.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{ y: -8, rotateY: -4 }}
              onClick={() => setSelectedId(book.id)}
              className={`group text-left flex flex-col items-center p-3 rounded-2xl border transition-all ${
                isSelected
                  ? 'bg-surface border-accent shadow-[0_0_30px_rgba(230,57,70,0.22)]'
                  : 'bg-surface/40 border-border hover:border-border/90 opacity-80 hover:opacity-100'
              }`}
            >
              <BookCoverArt book={book} />
              <span
                className={`mt-3 text-[11px] font-mono ${
                  isSelected ? 'text-accent font-semibold' : 'text-muted'
                }`}
              >
                {isSelected ? '● Viewing Story' : 'Click to Explore →'}
              </span>
            </motion.button>
          )
        })}
      </div>

      {/* Selected Book Visual Story Walkthrough */}
      <motion.div
        key={activeBook.id}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className={`rounded-3xl border border-border bg-gradient-to-br ${activeBook.gradient} p-6 sm:p-10 shadow-2xl`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Cover + Quote + Personal impact */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex justify-center lg:justify-start">
              <BookCoverArt book={activeBook} />
            </div>

            <blockquote
              className="p-4 rounded-xl bg-bg/90 border-l-2 text-sm italic text-text/95 leading-relaxed"
              style={{ borderColor: activeBook.accent }}
            >
              &ldquo;{activeBook.quote}&rdquo;
            </blockquote>

            <div className="p-4 rounded-xl bg-bg/80 border border-border">
              <p className="text-[11px] font-mono uppercase tracking-widest mb-1.5" style={{ color: activeBook.accent }}>
                How It Shaped Me
              </p>
              <p className="text-sm text-muted leading-relaxed">
                {activeBook.howItChangedMe}
              </p>
            </div>
          </div>

          {/* Right column: Interactive Visual Model + Step-by-step Chapters + Takeaways */}
          <div className="lg:col-span-8 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className="text-xs font-mono px-3 py-1 rounded-full bg-bg border border-border"
                  style={{ color: activeBook.accent }}
                >
                  {activeBook.category}
                </span>
                <span className="text-xs font-mono text-muted">
                  by {activeBook.author} · {activeBook.rating}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-black">
                {activeBook.title}
              </h2>
              <p className="text-muted text-sm mt-1">{activeBook.subtitle}</p>
            </div>

            {/* Interactive SVG Diagram specific to this book */}
            <BookInteractiveDiagram book={activeBook} />

            {/* Step-by-Step Visual Story Chapters */}
            <div>
              <p className="font-mono text-xs text-muted uppercase tracking-widest mb-3">
                Visual Story Breakdown
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeBook.chapters.map(ch => (
                  <div
                    key={ch.step}
                    className="p-5 rounded-2xl bg-bg/85 border border-border flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className="text-[11px] font-mono font-bold"
                          style={{ color: activeBook.accent }}
                        >
                          {ch.step}
                        </span>
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-surface border border-border text-text">
                          {ch.metric}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold mb-1.5">
                        {ch.heading}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted leading-relaxed">
                        {ch.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Takeaways */}
            <div className="p-5 rounded-2xl bg-bg/75 border border-border">
              <p className="font-mono text-xs text-muted uppercase tracking-widest mb-3">
                Builder Takeaways
              </p>
              <ul className="space-y-2">
                {activeBook.takeaways.map(t => (
                  <li key={t} className="text-sm text-text/90 flex gap-2.5">
                    <span style={{ color: activeBook.accent }}>→</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </WorldPageShell>
  )
}
