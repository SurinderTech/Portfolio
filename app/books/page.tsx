'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import WorldPageShell from '@/app/components/WorldPageShell'
import { booksList } from '@/app/data/world'

const statuses = ['All', 'Reading', 'Completed', 'Up Next'] as const

export default function BooksPage() {
  const [filter, setFilter] = useState<(typeof statuses)[number]>('All')

  const filtered =
    filter === 'All'
      ? booksList
      : booksList.filter(b => b.status === filter)

  return (
    <WorldPageShell
      label="MY WORLD · BOOKSHELF"
      title="Books I"
      highlight="Read"
      description="The books shaping how I design systems, build habits, and think about AI, software leverage, and startups."
    >
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {statuses.map(s => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-full text-xs font-mono border transition-all ${
              filter === s
                ? 'bg-accent text-white border-accent'
                : 'bg-surface text-muted border-border hover:text-text'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((book, i) => (
          <motion.div
            key={book.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="service-card rounded-2xl border border-border bg-surface p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-bg border border-border text-muted">
                  {book.category}
                </span>
                <span
                  className="text-xs font-mono px-3 py-1 rounded-full border border-border bg-bg"
                  style={{ color: book.accent }}
                >
                  {book.status} · {book.rating}
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold mb-1">
                {book.title}
              </h2>
              <p className="text-sm text-muted mb-4">by {book.author}</p>

              {/* Progress */}
              <div className="mb-5">
                <div className="flex justify-between text-[11px] font-mono text-muted mb-1.5">
                  <span>Reading Progress</span>
                  <span>{book.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-bg overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${book.progress}%`,
                      backgroundColor: book.accent,
                    }}
                  />
                </div>
              </div>

              <blockquote className="px-4 py-3 rounded-xl bg-bg border-l-2 border-accent text-sm italic text-text/90 mb-5">
                &ldquo;{book.quote}&rdquo;
              </blockquote>

              <div>
                <p className="text-xs font-mono text-muted uppercase tracking-widest mb-2">
                  Key Takeaways
                </p>
                <ul className="space-y-1.5">
                  {book.takeaways.map(t => (
                    <li key={t} className="text-sm text-muted flex gap-2">
                      <span className="text-accent">•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </WorldPageShell>
  )
}
