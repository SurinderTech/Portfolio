'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import WorldPageShell from '@/app/components/WorldPageShell'
import { hobbiesList } from '@/app/data/world'

export default function HobbiesPage() {
  return (
    <WorldPageShell
      label="MY WORLD · HOBBIES & CODING LIFE"
      title="Hobbies &"
      highlight="Daily Loop"
      description="Everything that fuels my creativity — late-night coding, chess strategy, lo-fi coding playlists, reading, writing, and photography."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hobbiesList.map((hobby, i) => (
          <motion.div
            key={hobby.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="service-card rounded-2xl border border-border bg-surface p-7 flex flex-col justify-between"
          >
            <div>
              <div className="text-4xl mb-4">{hobby.emoji}</div>
              <p className="text-xs font-mono text-muted mb-1">{hobby.subtitle}</p>
              <h2 className="font-display text-2xl font-bold mb-3">{hobby.title}</h2>
              <p className="text-sm text-muted leading-relaxed mb-5">
                {hobby.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {hobby.tags.map(tag => (
                  <span key={tag} className="pill text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {hobby.href && (
              <div className="pt-4 border-t border-border/60">
                <Link
                  href={hobby.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-text hover:text-accent transition-colors"
                >
                  {hobby.hrefLabel || 'Explore →'}
                </Link>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </WorldPageShell>
  )
}
