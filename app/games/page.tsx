'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import WorldPageShell from '@/app/components/WorldPageShell'
import { gamesList } from '@/app/data/world'

export default function GamesPage() {
  return (
    <WorldPageShell
      label="MY WORLD · GAMES"
      title="Games I"
      highlight="Play"
      description="Strategy games, late-night blitz chess, and competitive problem-solving. Click Chess Arena below to launch and play a live match right inside the browser."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {gamesList.map((game, i) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="service-card rounded-2xl border border-border bg-surface p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-4xl">{game.emoji}</span>
                <span
                  className="text-xs font-mono px-3 py-1 rounded-full border border-border bg-bg"
                  style={{ color: game.accent }}
                >
                  {game.status}
                </span>
              </div>
              <p className="text-xs font-mono text-muted mb-1">{game.genre}</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">
                {game.title}
              </h2>
              <p className="text-sm text-muted leading-relaxed mb-6">
                {game.description}
              </p>
            </div>

            <div>
              {game.external ? (
                <a
                  href={game.playHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bg border border-border text-sm font-medium hover:border-accent hover:text-accent transition-all"
                >
                  {game.ctaLabel}
                </a>
              ) : (
                <Link
                  href={game.playHref}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-all"
                >
                  {game.ctaLabel}
                </Link>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </WorldPageShell>
  )
}
