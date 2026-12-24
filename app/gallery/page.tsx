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

const categories = ['All', 'Portraits', 'Moments', 'Studio'] as const

export default function FullHdGalleryPage() {
  const [viewMode, setViewMode] = useState<'hd' | '3d'>('hd')
  const [category, setCategory] = useState<(typeof categories)[number]>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [zoomed, setZoomed] = useState(false)

  const filtered =
    category === 'All'
      ? galleryPhotos
      : galleryPhotos.filter(p => p.category === category)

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
      label="MY WORLD · PERSONAL ARCHIVE"
      title="Photo"
      highlight="Gallery HD"
      description="Native full-resolution photos without downscaling or heavy crops. Switch between the Full HD Masonry Grid (with zoomable lightbox) and the interactive 3D Chrome Frame Showcase."
    >
      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {viewMode === 'hd' &&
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
                    ? 'bg-accent text-white border-accent'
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
            onClick={() => setViewMode('hd')}
            className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
              viewMode === 'hd'
                ? 'bg-accent text-white'
                : 'text-muted hover:text-text'
            }`}
          >
            Full HD Grid ({filtered.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
              viewMode === '3d'
                ? 'bg-accent text-white'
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
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((photo, idx) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="break-inside-avoid group relative rounded-2xl overflow-hidden border border-border bg-surface cursor-zoom-in"
              onClick={() => {
                setActiveIndex(idx)
                setZoomed(false)
              }}
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="eager"
                decoding="async"
                className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-mono text-accent">{photo.category}</p>
                  <p className="font-semibold text-sm text-white">{photo.title}</p>
                  <p className="text-xs text-white/75">{photo.caption}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur text-[11px] font-mono text-white shrink-0">
                  HD View ⤢
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Full-Screen Native-Resolution HD Lightbox */}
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
                  {activePhoto.category} · {(activeIndex ?? 0) + 1} / {filtered.length}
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

            {/* Center Full HD Image */}
            <div
              className="flex-1 flex items-center justify-center overflow-auto my-4"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                onClick={() => setZoomed(z => !z)}
                className={`rounded-xl shadow-2xl transition-transform duration-300 ${
                  zoomed
                    ? 'scale-150 cursor-zoom-out max-h-none max-w-none'
                    : 'max-h-[78vh] max-w-[92vw] object-contain cursor-zoom-in'
                }`}
              />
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
                {activePhoto.caption} · Use ← / → keys or Esc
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
