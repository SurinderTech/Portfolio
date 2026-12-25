'use client'
import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'

const MINI_CHESS_ROWS = [
  ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'],
  ['♟', '♟', '♟', '', '♟', '♟', '♟', '♟'],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '♟', '', '', '', ''],
  ['', '', '', '♙', '♙', '', '', ''],
  ['', '', '♘', '', '', '', '', ''],
  ['♙', '♙', '♙', '', '', '♙', '♙', '♙'],
  ['♖', '', '♗', '♕', '♔', '♗', '♘', '♖'],
]

export default function MyWorld() {
  const railRef = useRef<HTMLDivElement>(null)
  const inView = useInView(railRef, { once: true, margin: '-80px' })

  return (
    <section id="world" className="py-24 border-t border-border/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <p className="section-label mb-4">KNOW THE BUILDER DEEPER</p>
          <h2 className="font-display text-5xl lg:text-7xl font-black leading-tight mb-4">
            Step Into{' '}
            <span className="italic gradient-text">My World</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-sm md:text-base">
            Whether you&apos;re a founder, recruiter, or fellow builder — scroll through the layers behind my engineering mindset, and click any stage to open its dedicated interactive space.
          </p>
        </div>

        <div ref={railRef} className="relative space-y-20">
          {/* Vertical step rail */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-px">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
              style={{ transformOrigin: 'top' }}
              className="w-full h-full bg-gradient-to-b from-accent via-accent2 to-accent"
            />
          </div>

          {/* STEP 01 — GAMES I LOVE TO PLAY */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center relative"
          >
            <div className="lg:pr-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface text-xs font-mono text-accent mb-4">
                <span>STEP 01</span>
                <span className="text-muted">·</span>
                <span>STRATEGY &amp; GAMES</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold mb-3">
                Games I Love to Play
              </h3>
              <p className="text-muted leading-relaxed mb-5 text-sm sm:text-base">
                Between architecture sprints, Chess is how I sharpen pattern recognition and calm decision-making under time pressure. Click into my Gaming World to challenge my built-in AI bot directly on a live board.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {['Chess Arena (vs AI)', 'Blitz 3+2', 'Tactical FPS', 'DSA Speedruns'].map(t => (
                  <span key={t} className="pill text-xs">{t}</span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/games"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-all shadow-lg"
                >
                  🎮 Enter Gaming World →
                </Link>
                <Link
                  href="/games/chess"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface border border-border text-sm font-medium hover:border-accent hover:text-accent transition-all"
                >
                  ♟️ Play Chess Now
                </Link>
              </div>
            </div>

            <div className="lg:pl-8">
              <Link
                href="/games/chess"
                className="group block rounded-2xl border border-border bg-surface p-5 hover:border-accent/60 transition-all shadow-2xl"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-muted">LIVE CHESS ARENA · CLICK TO PLAY</span>
                  <span className="text-xs font-mono text-accent group-hover:translate-x-1 transition-transform">
                    Launch Board →
                  </span>
                </div>
                <div className="grid grid-cols-8 aspect-[16/10] rounded-xl overflow-hidden border border-border/80">
                  {MINI_CHESS_ROWS.map((row, r) =>
                    row.map((cell, c) => (
                      <div
                        key={`${r}-${c}`}
                        className={`flex items-center justify-center text-base sm:text-lg ${
                          (r + c) % 2 === 0 ? 'bg-[#26262e]' : 'bg-[#141418]'
                        } ${r <= 1 ? 'text-accent' : 'text-white'}`}
                      >
                        {cell}
                      </div>
                    ))
                  )}
                </div>
              </Link>
            </div>
          </motion.div>

          {/* STEP 02 — SONGS & SINGER ON LOOP */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center relative"
          >
            <div className="lg:order-2 lg:pl-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface text-xs font-mono text-accent2 mb-4">
                <span>STEP 02</span>
                <span className="text-muted">·</span>
                <span>CODING SOUNDTRACK</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold mb-3">
                Favourite Singers on Loop
              </h3>
              <p className="text-muted leading-relaxed mb-5 text-sm sm:text-base">
                Late-night shipping runs on rhythm. Taylor Swift, Ariana Grande, and Selena Gomez stay on repeat — open my Music Studio to listen live, search any song, and build your own playlist.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {['Taylor Swift', 'Ariana Grande', 'Selena Gomez', 'Live Song Search'].map(t => (
                  <span key={t} className="pill text-xs">{t}</span>
                ))}
              </div>
              <Link
                href="/music"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface border border-border text-sm font-semibold hover:border-accent hover:text-accent transition-all"
              >
                🎧 Open Music &amp; Playlist Studio →
              </Link>
            </div>

            <div className="lg:order-1 lg:pr-8">
              <Link
                href="/music"
                className="group block rounded-2xl border border-border bg-gradient-to-br from-purple-900/20 via-surface to-surface p-6 hover:border-accent2/60 transition-all shadow-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-2 text-xs font-mono text-accent">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    NOW LOOPING · CODE MODE
                  </span>
                  <span className="text-xs font-mono text-muted group-hover:text-text transition-colors">
                    Search &amp; Listen →
                  </span>
                </div>
                <p className="font-display text-2xl font-bold mb-1">Taylor Swift · Ariana Grande · Selena Gomez</p>
                <p className="text-xs text-muted mb-4">Live player, real song search &amp; custom playlist maker</p>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    { src: '/singers/taylor-2.jpg', name: 'Taylor' },
                    { src: '/singers/ariana-1.jpg', name: 'Ariana' },
                    { src: '/singers/selena-2.jpg', name: 'Selena' },
                  ].map(s => (
                    <div key={s.name} className="relative h-20 rounded-xl overflow-hidden border border-border/70">
                      <img src={s.src} alt={s.name} className="w-full h-full object-cover object-top" />
                    </div>
                  ))}
                </div>
                <div className="h-10 rounded-xl bg-bg/90 border border-border/70 px-4 flex items-end justify-between gap-1.5 pb-2">
                  {[35, 70, 50, 90, 60, 85, 45, 95, 65, 80, 40, 75, 55, 88].map((pct, idx) => (
                    <span
                      key={idx}
                      className="flex-1 rounded-full bg-gradient-to-t from-accent to-accent2 opacity-80 group-hover:opacity-100 transition-opacity"
                      style={{ height: `${pct}%` }}
                    />
                  ))}
                </div>
              </Link>
            </div>
          </motion.div>

          {/* STEP 03 — BOOKS I READ */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center relative"
          >
            <div className="lg:pr-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface text-xs font-mono text-blue-400 mb-4">
                <span>STEP 03</span>
                <span className="text-muted">·</span>
                <span>VISUAL BOOKSHELF</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold mb-3">
                Books Shaping My Craft
              </h3>
              <p className="text-muted leading-relaxed mb-5 text-sm sm:text-base">
                Walk visually through Atomic Habits, The 5 AM Club, The Subtle Art of Not Giving a F*ck, The Psychology of Money, and Zero to One — with interactive diagrams, quotes, and stories.
              </p>
              <Link
                href="/books"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface border border-border text-sm font-semibold hover:border-accent hover:text-accent transition-all"
              >
                📚 Explore Books Visually →
              </Link>
            </div>

            <div className="lg:pl-8">
              <Link
                href="/books"
                className="group block rounded-2xl border border-border bg-surface p-6 hover:border-blue-400/50 transition-all shadow-2xl space-y-2.5"
              >
                {[
                  { title: 'Atomic Habits', author: '1.01³⁶⁵ = 37.78× Compounding', color: '#f59e0b' },
                  { title: 'The 5 AM Club', author: '20 / 20 / 20 Victory Hour', color: '#ec4899' },
                  { title: 'The Subtle Art of Not Giving a F*ck', author: 'Signal Over Noise', color: '#f97316' },
                  { title: 'The Psychology of Money', author: 'Time × Compounding', color: '#10b981' },
                  { title: 'Zero to One', author: '0 → 1 Vertical Innovation', color: '#0ea5e9' },
                ].map(b => (
                  <div key={b.title} className="px-3.5 py-2.5 rounded-xl bg-bg border border-border/60 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-text truncate">{b.title}</span>
                    <span className="text-[11px] font-mono shrink-0" style={{ color: b.color }}>{b.author}</span>
                  </div>
                ))}
              </Link>
            </div>
          </motion.div>

          {/* STEP 04 — ENGINEERING BLOGS */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center relative"
          >
            <div className="lg:order-2 lg:pl-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface text-xs font-mono text-emerald-400 mb-4">
                <span>STEP 04</span>
                <span className="text-muted">·</span>
                <span>TECHNICAL WRITING</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold mb-3">
                Blogs &amp; Architecture Notes
              </h3>
              <p className="text-muted leading-relaxed mb-5 text-sm sm:text-base">
                I document how I actually build production systems — from multi-agent LangGraph orchestration in GrowthOS to 3-layer deduplication pipelines and WebRTC AI interview avatars.
              </p>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface border border-border text-sm font-semibold hover:border-accent hover:text-accent transition-all"
              >
                ✍️ Read Engineering Blogs →
              </Link>
            </div>

            <div className="lg:order-1 lg:pr-8">
              <Link
                href="/blogs"
                className="group block rounded-2xl border border-border bg-surface p-6 hover:border-emerald-400/50 transition-all shadow-2xl font-mono"
              >
                <div className="flex items-center gap-2 mb-4 text-[11px] text-muted">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                  <span className="ml-2">~/surinder/blogs/latest.md</span>
                </div>
                <div className="space-y-2.5 text-xs">
                  <p className="text-accent">01 · How I Built GrowthOS with LangGraph</p>
                  <p className="text-text/90">02 · 3-Layer Deduplication in Autonomous Job Agent</p>
                  <p className="text-muted">03 · Real-Time WebRTC AI Avatars in InterviewAI</p>
                  <p className="text-muted">04 · Chess, Lo-Fi Loops &amp; Late-Night Shipping</p>
                </div>
              </Link>
            </div>
          </motion.div>

          {/* STEP 05 — HOBBIES & PERSONAL ARCHIVE */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center relative"
          >
            <div className="lg:pr-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface text-xs font-mono text-amber-400 mb-4">
                <span>STEP 05</span>
                <span className="text-muted">·</span>
                <span>OUTSIDE THE TERMINAL</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold mb-3">
                Hobbies &amp; Personal Space
              </h3>
              <p className="text-muted leading-relaxed mb-5 text-sm sm:text-base">
                Want to see the full picture behind the code? Explore all my daily hobbies, coding rituals, and — if you&apos;d like to step even closer — open my dedicated HD Photo Gallery &amp; 3D Frame Showcase.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/hobbies"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface border border-border text-sm font-semibold hover:border-accent hover:text-accent transition-all"
                >
                  ⚡ Explore Hobbies →
                </Link>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-bg border border-border text-sm text-muted hover:text-text hover:border-accent/50 transition-all"
                >
                  📸 Open Personal Gallery →
                </Link>
              </div>
            </div>

            <div className="lg:pl-8">
              <Link
                href="/hobbies"
                className="group block rounded-2xl border border-border bg-surface p-6 hover:border-amber-400/50 transition-all shadow-2xl font-mono text-xs"
              >
                <div className="text-muted mb-3">$ cat ~/.surinder/world.json</div>
                <pre className="text-text/90 leading-relaxed overflow-x-auto">
{`{
  "builder": "Surinder Kumar",
  "mode": "AI Agents + Full-Stack",
  "games": ["Chess", "Blitz 3+2"],
  "musicLoop": "Taylor Swift · Ariana · Selena",
  "reading": "Atomic Habits · 5AM Club · Zero to One",
  "gallery": "/gallery (Hackathons & Trips)"
}`}
                </pre>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
