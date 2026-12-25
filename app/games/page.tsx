'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import WorldPageShell from '@/app/components/WorldPageShell'
import { gamesList } from '@/app/data/world'

const PREVIEW_BOARD = [
  ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'],
  ['♟', '♟', '♟', '', '♟', '♟', '♟', '♟'],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '♟', '', '', '', ''],
  ['', '', '', '♙', '♙', '', '', ''],
  ['', '', '♘', '', '', '', '', ''],
  ['♙', '♙', '♙', '', '', '♙', '♙', '♙'],
  ['♖', '', '♗', '♕', '♔', '♗', '♘', '♖'],
]

export default function GamesPage() {
  const otherGames = gamesList.filter(g => g.id !== 'chess')

  return (
    <WorldPageShell
      label="MY WORLD · GAMING ARENA"
      title="Surinder's"
      highlight="Gaming World"
      description="Strategy games, late-night blitz chess, and competitive problem-solving. Step into the arena below — launch Chess right here or explore the other games in my rotation."
    >
      {/* Featured Interactive Chess Arena Banner */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-accent/40 bg-gradient-to-br from-red-900/25 via-surface to-purple-900/15 p-7 sm:p-10 mb-10 shadow-2xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-mono mb-4">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              FEATURED ARENA · PLAYABLE LIVE
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-black mb-3">
              Chess <span className="italic gradient-text">Arena</span>
            </h2>
            <p className="text-muted text-sm sm:text-base leading-relaxed mb-6">
              My favourite strategy game between coding sprints. Play a complete match right inside this portfolio — featuring legal move validation, castling, en passant, promotion, move history, and a built-in tactical AI opponent.
            </p>

            <div className="grid grid-cols-3 gap-3 mb-7">
              {[
                { label: 'AI Engine', value: 'Minimax + αβ' },
                { label: 'Modes', value: 'vs Bot / PvP' },
                { label: 'Rules', value: 'Full Legal' },
              ].map(s => (
                <div key={s.label} className="px-3.5 py-2.5 rounded-xl bg-bg/80 border border-border">
                  <p className="text-[10px] font-mono text-muted uppercase">{s.label}</p>
                  <p className="text-xs sm:text-sm font-semibold text-text mt-0.5">{s.value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/games/chess"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-[#06090F] text-sm font-semibold hover:bg-accent/90 transition-all glow-cyan"
              >
                ♟️ Play Chess Now →
              </Link>
              <a
                href="https://lichess.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-bg border border-border text-sm font-medium text-text hover:border-accent transition-all"
              >
                ⚡ Open Lichess ↗
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Link
              href="/games/chess"
              className="group block rounded-2xl border border-border bg-bg p-4 hover:border-accent transition-all"
            >
              <div className="grid grid-cols-8 aspect-square rounded-xl overflow-hidden border border-border">
                {PREVIEW_BOARD.map((row, r) =>
                  row.map((cell, c) => (
                    <div
                      key={`${r}-${c}`}
                      className={`flex items-center justify-center text-xl sm:text-2xl ${
                        (r + c) % 2 === 0 ? 'bg-[#2a2a32]' : 'bg-[#15151a]'
                      } ${r <= 1 ? 'text-accent' : 'text-white'}`}
                    >
                      {cell}
                    </div>
                  ))
                )}
              </div>
              <div className="mt-3 flex items-center justify-between text-xs font-mono text-muted">
                <span>Click board to start a match</span>
                <span className="text-accent group-hover:translate-x-1 transition-transform">
                  Enter Arena →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Other Games in Rotation */}
      <h3 className="font-display text-2xl font-bold mb-5">More Games &amp; Challenges</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {otherGames.map((game, i) => (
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
              <h4 className="font-display text-2xl font-bold mb-3">
                {game.title}
              </h4>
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bg border border-border text-sm font-medium hover:border-accent hover:text-accent transition-all"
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
