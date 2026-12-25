'use client'
import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { AnimatePresence, motion } from 'framer-motion'
import WorldPageShell from '@/app/components/WorldPageShell'
import { galleryPhotos } from '@/app/data/world'

const ChromeFrameStand = dynamic(
  () => import('@/app/components/sections/Gallery').then(m => m.ChromeFrameStand),
  { ssr: false }
)

const categories = ['All', 'HACKATHONS', 'BUILDER SHOOTS', 'LIVE DEMOS'] as const

export default function StoryGalleryPage() {
  const [viewMode, setViewMode] = useState<'stories' | '3d'>('stories')
  const [category, setCategory] = useState<(typeof categories)[number]>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [zoomed, setZoomed] = useState(false)

  const filtered =
    category === 'All'
      ? galleryPhotos
      : galleryPhotos.filter(p => p.category === category)

  const featuredStories = galleryPhotos.filter(p => p.featured)

  useEffect(() => {
    if (activeIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null)
        setZoomed(false)
      } else if (e.key === 'ArrowRight') {
        setActiveIndex(i => (i === null ? null : (i + 1) % filtered.length))
        setZoomed(false)
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex(i =>
          i === null ? null : (i - 1 + filtered.length) % filtered.length
        )
        setZoomed(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, filtered.length])

  const activePhoto = activeIndex !== null ? filtered[activeIndex] : null

  return (
    <WorldPageShell
      label="MY WORLD · VISUAL STORIES"
      title="Stories Behind"
      highlight="The Frames"
      description="Every photo here marks a real chapter — from pitching at INNO-TECH 2025 hackathons to climbing Himalayan snow peaks and late-night builder rituals. Click any chapter to inspect in Full HD."
    >
      {/* Featured Story Spotlights */}
      {viewMode === 'stories' && category === 'All' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {featuredStories.map((story, idx) => {
            const globalIdx = filtered.findIndex(p => p.id === story.id)
            return (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                onClick={() => {
                  setActiveIndex(globalIdx >= 0 ? globalIdx : 0)
                  setZoomed(false)
                }}
                className="group cursor-pointer rounded-3xl overflow-hidden border border-border bg-surface hover:border-accent/60 transition-all grid grid-cols-1 sm:grid-cols-12"
              >
                <div className="sm:col-span-5 relative min-h-[240px] overflow-hidden bg-bg">
                  <img
                    src={story.src}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur text-[10px] font-mono text-accent">
                    FEATURED CHAPTER
                  </span>
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-muted mb-2">
                      <span className="text-accent">{story.category}</span>
                      <span>·</span>
                      <span>{story.date}</span>
                    </div>
                    <h2 className="font-display text-2xl font-bold mb-1">
                      {story.title}
                    </h2>
                    <p className="text-xs font-mono text-muted mb-3">
                      📍 {story.location} — {story.subtitle}
                    </p>
                    <p className="text-sm text-muted leading-relaxed">
                      {story.story}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-xs font-mono">
                    <span className="text-text group-hover:text-accent transition-colors">
                      Open Full HD Story ⤢
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {viewMode === 'stories' &&
            categories.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat)
                  setActiveIndex(null)
                }}
                className={`px-4 py-2 rounded-full text-xs font-mono border transition-all ${
                  category === cat
                    ? 'bg-accent text-[#06090F] border-accent'
                    : 'bg-surface text-muted border-border hover:text-text'
                }`}
              >
                {cat}
              </button>
            ))}
        </div>

        <div className="flex items-center gap-2 bg-surface border border-border rounded-full p-1">
          <button
            type="button"
            onClick={() => setViewMode('stories')}
            className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
              viewMode === 'stories'
                ? 'bg-accent text-[#06090F]'
                : 'text-muted hover:text-text'
            }`}
          >
            Story Chapters ({filtered.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
              viewMode === '3d'
                ? 'bg-accent text-[#06090F]'
                : 'text-muted hover:text-text'
            }`}
          >
            3D Chrome Stand
          </button>
        </div>
      </div>

      {viewMode === '3d' ? (
        <div className="max-w-3xl mx-auto">
          <ChromeFrameStand />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((photo, idx) => (
            <motion.article
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              onClick={() => {
                setActiveIndex(idx)
                setZoomed(false)
              }}
              className="group cursor-pointer rounded-2xl overflow-hidden border border-border bg-surface hover:border-accent/50 transition-all flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-bg">
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur text-[10px] font-mono text-white">
                  {photo.category}
                </span>
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur text-[10px] font-mono text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  HD View ⤢
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-mono text-muted mb-1">
                    {photo.date} · 📍 {photo.location}
                  </p>
                  <h3 className="font-display text-xl font-bold mb-1">
                    {photo.title}
                  </h3>
                  <p className="text-xs font-mono text-accent mb-2.5">
                    {photo.subtitle}
                  </p>
                  <p className="text-sm text-muted leading-relaxed">
                    {photo.story}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Full-Screen Native-Resolution HD Lightbox with Full Story */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setActiveIndex(null)
              setZoomed(false)
            }}
            className="fixed inset-0 z-[1000] bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
          >
            {/* Top controls */}
            <div
              className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
              onClick={e => e.stopPropagation()}
            >
              <div>
                <p className="text-xs font-mono text-accent">
                  {activePhoto.category} · {activePhoto.date} · 📍 {activePhoto.location}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                  {activePhoto.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed(z => !z)}
                  className="px-3.5 py-2 rounded-full bg-surface border border-border text-xs font-mono text-text hover:border-accent transition-colors"
                >
                  {zoomed ? 'Fit Screen' : 'Zoom HD (1.6x)'}
                </button>
                <a
                  href={activePhoto.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-full bg-surface border border-border text-xs font-mono text-text hover:border-accent transition-colors"
                >
                  Open Original ↗
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(null)
                    setZoomed(false)
                  }}
                  className="w-9 h-9 rounded-full bg-surface border border-border text-white hover:border-accent flex items-center justify-center"
                  aria-label="Close HD preview"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Center Full HD Image + Story Panel */}
            <div
              className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-6 overflow-auto my-4 max-w-6xl w-full mx-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex-1 flex items-center justify-center overflow-auto">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  onClick={() => setZoomed(z => !z)}
                  className={`rounded-xl shadow-2xl transition-transform duration-300 ${
                    zoomed
                      ? 'scale-150 cursor-zoom-out max-h-none max-w-none'
                      : 'max-h-[70vh] max-w-full object-contain cursor-zoom-in'
                  }`}
                />
              </div>

              <div className="lg:w-80 shrink-0 p-5 rounded-2xl bg-surface/90 border border-border space-y-2">
                <p className="text-[11px] font-mono text-accent uppercase tracking-widest">
                  The Story
                </p>
                <p className="font-display text-lg font-bold text-white">
                  {activePhoto.subtitle}
                </p>
                <p className="text-sm text-muted leading-relaxed">
                  {activePhoto.story}
                </p>
              </div>
            </div>

            {/* Bottom Prev / Next */}
            <div
              className="flex items-center justify-between max-w-6xl w-full mx-auto"
              onClick={e => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(i =>
                    i === null ? null : (i - 1 + filtered.length) % filtered.length
                  )
                  setZoomed(false)
                }}
                className="px-5 py-2.5 rounded-full bg-surface border border-border text-sm text-text hover:border-accent transition-colors"
              >
                ← Prev
              </button>
              <p className="hidden sm:block text-xs text-muted">
                {(activeIndex ?? 0) + 1} / {filtered.length} · Use ← / → keys or Esc
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(i =>
                    i === null ? null : (i + 1) % filtered.length
                  )
                  setZoomed(false)
                }}
                className="px-5 py-2.5 rounded-full bg-surface border border-border text-sm text-text hover:border-accent transition-colors"
              >
                Next →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </WorldPageShell>
  )
}
