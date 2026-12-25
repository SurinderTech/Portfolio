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
      label="04 // PHYSICAL LIBRARY & MENTAL MODELS"
      title="Books That"
      highlight="Built My Mind"
      description="Step visually through the 6 books on my shelf — Zero to One, Atomic Habits, The Psychology of Money, Do Epic Shit, The Subtle Art of Not Giving a F*ck, and The 5 AM Club."
    >
      {/* Visual 3D-tilted Bookshelf Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        {booksList.map((book, i) => {
          const isSelected = book.id === activeBook.id
          return (
            <motion.button
              key={book.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedId(book.id)}
              className={`group text-left flex flex-col items-center p-2.5 rounded-2xl border transition-all ${
                isSelected
                  ? 'glass-panel border-[#00E5FF] shadow-[0_0_28px_rgba(0,229,255,0.2)]'
                  : 'bg-[#0E1624]/35 border-[rgba(56,189,248,0.16)] opacity-80 hover:opacity-100'
              }`}
            >
              <BookCoverArt book={book} />
              <span
                className={`mt-2.5 text-[10px] font-mono ${
                  isSelected ? 'text-[#00E5FF] font-semibold' : 'text-[#94A3B8]'
                }`}
              >
                {isSelected ? '● ACTIVE' : 'INSPECT →'}
              </span>
            </motion.button>
          )
        })}
      </div>

      {/* Selected Book Visual Story Walkthrough */}
      <motion.div
        key={activeBook.id}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel rounded-3xl p-6 sm:p-10 shadow-2xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-5">
            <div className="flex justify-center lg:justify-start">
              <BookCoverArt book={activeBook} />
            </div>

            <blockquote
              className="p-4 rounded-xl bg-[#06090F]/85 border-l-2 text-sm italic text-[#E2E8F0] leading-relaxed"
              style={{ borderColor: activeBook.accent }}
            >
              &ldquo;{activeBook.quote}&rdquo;
            </blockquote>

            <div className="p-4 rounded-xl bg-[#06090F]/80 border border-[rgba(56,189,248,0.18)]">
              <p
                className="text-[11px] font-mono uppercase tracking-widest mb-1.5"
                style={{ color: activeBook.accent }}
              >
                Applied To My Execution
              </p>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {activeBook.howItChangedMe}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className="text-xs font-mono px-3 py-1 rounded-full bg-[#06090F] border border-[rgba(56,189,248,0.2)]"
                  style={{ color: activeBook.accent }}
                >
                  {activeBook.category}
                </span>
                <span className="text-xs font-mono text-[#94A3B8]">
                  by {activeBook.author} · {activeBook.rating}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#E2E8F0]">
                {activeBook.title}
              </h2>
              <p className="text-[#94A3B8] text-sm mt-1">{activeBook.subtitle}</p>
            </div>

            <BookInteractiveDiagram book={activeBook} />

            <div>
              <p className="font-mono text-xs text-[#94A3B8] uppercase tracking-widest mb-3">
                Visual Breakdown
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeBook.chapters.map(ch => (
                  <div
                    key={ch.step}
                    className="p-5 rounded-2xl bg-[#06090F]/80 border border-[rgba(56,189,248,0.18)]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className="text-[11px] font-mono font-bold"
                        style={{ color: activeBook.accent }}
                      >
                        {ch.step}
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#0E1624] border border-[rgba(56,189,248,0.2)] text-[#E2E8F0]">
                        {ch.metric}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold mb-1.5 text-[#E2E8F0]">
                      {ch.heading}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                      {ch.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </WorldPageShell>
  )
}
