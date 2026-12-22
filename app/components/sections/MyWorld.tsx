'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'

const worldCards = [
  {
    step: '01',
    emoji: '♟️',
    title: 'Games & Live Chess',
    subtitle: 'Play Chess vs AI or friends',
    description:
      'Step into my Games Arena — click to open the playable Chess board right inside this site, plus blitz chess and puzzle links.',
    href: '/games/chess',
    secondaryHref: '/games',
    secondaryLabel: 'All Games',
    cta: 'Play Chess →',
    gradient: 'from-red-900/30 via-surface to-surface',
    badge: 'Playable Live',
  },
  {
    step: '02',
    emoji: '🎧',
    title: 'Songs & Coding Loop',
    subtitle: 'Favourite singer on repeat',
    description:
      'Arijit Singh, Karan Aujla & lo-fi synth focus loops I keep running during late-night builds — with a built-in coding focus player.',
    href: '/music',
    cta: 'Open Music Loop →',
    gradient: 'from-purple-900/30 via-surface to-surface',
    badge: 'On Loop',
  },
  {
    step: '03',
    emoji: '📚',
    title: 'Books I Read',
    subtitle: 'Systems, AI & Mindset',
    description:
      'Books shaping how I architect software and build products — with key takeaways, quotes, and current reading progress.',
    href: '/books',
    cta: 'Browse Bookshelf →',
    gradient: 'from-blue-900/30 via-surface to-surface',
    badge: '5 Curated Reads',
  },
  {
    step: '04',
    emoji: '✍️',
    title: 'Blogs I Write',
    subtitle: 'Engineering & Builder Notes',
    description:
      'Deep dives into multi-agent systems, 3-layer deduplication, WebRTC AI avatars, and practical lessons from shipping.',
    href: '/blogs',
    cta: 'Read Articles →',
    gradient: 'from-emerald-900/30 via-surface to-surface',
    badge: '4 Articles',
  },
  {
    step: '05',
    emoji: '📸',
    title: 'Full HD Photo Gallery',
    subtitle: 'Crisp native-resolution frames',
    description:
      'Explore every portrait, travel frame, and studio snapshot in full HD resolution with an interactive zoomable lightbox.',
    href: '/gallery',
    cta: 'Open HD Gallery →',
    gradient: 'from-amber-900/25 via-surface to-surface',
    badge: '11 HD Frames',
  },
  {
    step: '06',
    emoji: '⚡',
    title: 'Hobbies & Coding Life',
    subtitle: 'Beyond the code editor',
    description:
      'Late-night coding rituals, problem solving, side-project experiments, and what keeps my curiosity sharp every day.',
    href: '/hobbies',
    cta: 'Explore Hobbies →',
    gradient: 'from-pink-900/25 via-surface to-surface',
    badge: 'Daily World',
  },
]

export default function MyWorld() {
  return (
    <section id="world" className="py-24 border-t border-border/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label mb-4">STEP INTO MY WORLD</p>
          <h2 className="font-display text-5xl lg:text-7xl font-black leading-tight mb-4">
            BEYOND{' '}
            <span className="italic gradient-text">THE CODE</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-sm md:text-base">
            Every interest has its own dedicated space — click any card below to play chess, listen to my coding loop, browse my bookshelf, read my blogs, or view photos in full HD.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {worldCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`service-card rounded-2xl border border-border bg-gradient-to-br ${card.gradient} p-7 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs text-muted tracking-widest">
                    {card.step}
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-border bg-bg/70 text-accent">
                    {card.badge}
                  </span>
                </div>

                <div className="text-4xl mb-4">{card.emoji}</div>
                <h3 className="font-display text-2xl font-bold mb-1">{card.title}</h3>
                <p className="text-xs font-mono text-muted mb-3">{card.subtitle}</p>
                <p className="text-sm text-muted leading-relaxed mb-6">
                  {card.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-border/60">
                <Link
                  href={card.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-text hover:text-accent transition-colors"
                >
                  {card.cta}
                </Link>
                {card.secondaryHref && (
                  <Link
                    href={card.secondaryHref}
                    className="text-xs font-mono text-muted hover:text-text transition-colors"
                  >
                    {card.secondaryLabel} →
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
