'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import WorldPageShell from '@/app/components/WorldPageShell'
import { codingTracks, favoriteSinger } from '@/app/data/world'

export default function MusicPage() {
  const [activeId, setActiveId] = useState<string>(codingTracks[0].id)
  const [playing, setPlaying] = useState(false)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const loopTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const activeTrack = codingTracks.find(t => t.id === activeId) || codingTracks[0]

  const stopSynth = () => {
    if (loopTimerRef.current) {
      clearInterval(loopTimerRef.current)
      loopTimerRef.current = null
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {})
      audioCtxRef.current = null
    }
    setPlaying(false)
  }

  const startSynth = (freqBase: number, bpm: number) => {
    stopSynth()
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    audioCtxRef.current = ctx

    const playChord = (step: number) => {
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {})
      }
      const now = ctx.currentTime
      const ratios = [1, 1.25, 1.5, 1.875]
      const transpose = step % 4 === 0 ? 1 : step % 4 === 1 ? 1.122 : step % 4 === 2 ? 0.89 : 1.059
      ratios.forEach((r, idx) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle'
        osc.frequency.setValueAtTime(freqBase * r * transpose, now)

        gain.gain.setValueAtTime(0.0001, now)
        gain.gain.exponentialRampToValueAtTime(0.025 / (idx + 1), now + 0.15)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4)

        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + 1.5)
      })
    }

    let step = 0
    playChord(step++)
    const intervalMs = Math.round((60 / bpm) * 2 * 1000)
    loopTimerRef.current = setInterval(() => {
      playChord(step++)
    }, intervalMs)

    setPlaying(true)
  }

  useEffect(() => {
    return () => stopSynth()
  }, [])

  const togglePlay = (track = activeTrack) => {
    if (playing && track.id === activeId) {
      stopSynth()
    } else {
      setActiveId(track.id)
      startSynth(track.freqBase, track.bpm)
    }
  }

  return (
    <WorldPageShell
      label="MY WORLD · SOUNDTRACK"
      title="Songs & Loop"
      highlight="During Code"
      description="The favourite singers, lo-fi coding rotations, and focus loops that keep me locked in during deep-work builds and late-night deployments."
    >
      {/* Favourite Singer Spotlight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-border bg-gradient-to-br from-red-900/25 via-surface to-purple-900/20 p-8 mb-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-mono mb-4">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              FAVOURITE SINGER ON LOOP
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
              {favoriteSinger.name}
            </h2>
            <p className="text-sm font-mono text-muted mb-4">
              {favoriteSinger.subtitle}
            </p>
            <p className="text-muted leading-relaxed text-sm sm:text-base mb-6">
              {favoriteSinger.bio}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {favoriteSinger.loopStats.map(stat => (
                <div
                  key={stat.label}
                  className="px-4 py-3 rounded-xl bg-bg/80 border border-border"
                >
                  <p className="text-[11px] font-mono text-muted uppercase">
                    {stat.label}
                  </p>
                  <p className="text-sm font-semibold text-text mt-0.5">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Built-in Lo-Fi Focus Synth Player */}
          <div className="lg:col-span-4 rounded-2xl bg-bg/90 border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-muted uppercase">
                Focus Synth Loop
              </span>
              <span className="text-xs font-mono text-accent">
                {activeTrack.bpm} BPM
              </span>
            </div>

            {/* Equalizer bars */}
            <div className="h-20 flex items-end justify-center gap-1.5 mb-5 px-4 py-3 rounded-xl bg-surface border border-border/60">
              {[0.4, 0.8, 0.6, 1, 0.7, 0.9, 0.5, 0.85, 0.65, 0.75].map((h, i) => (
                <motion.div
                  key={i}
                  animate={
                    playing
                      ? { height: [`${h * 25}%`, `${h * 95}%`, `${h * 35}%`] }
                      : { height: '20%' }
                  }
                  transition={
                    playing
                      ? { duration: 0.7 + (i % 4) * 0.15, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.3 }
                  }
                  className="w-2 rounded-full bg-gradient-to-t from-accent to-accent2"
                />
              ))}
            </div>

            <p className="font-semibold text-sm truncate mb-0.5">{activeTrack.title}</p>
            <p className="text-xs text-muted truncate mb-4">{activeTrack.artist}</p>

            <button
              type="button"
              onClick={() => togglePlay(activeTrack)}
              className="w-full py-3 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-all"
            >
              {playing ? '⏸ Pause Focus Loop' : '▶ Play Ambient Focus Loop'}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Track Rotation List */}
      <h3 className="font-display text-2xl font-bold mb-5">On Repeat Rotation</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {codingTracks.map(track => {
          const isCurrent = track.id === activeId
          return (
            <div
              key={track.id}
              className={`rounded-2xl border p-6 transition-all ${
                isCurrent
                  ? 'bg-surface border-accent/60'
                  : 'bg-surface border-border hover:border-border/80'
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-bg border border-border text-accent">
                    {track.vibe} · {track.bpm} BPM
                  </span>
                  <h4 className="font-display text-xl font-bold mt-2">{track.title}</h4>
                  <p className="text-xs text-muted mt-0.5">{track.artist}</p>
                </div>
                <button
                  type="button"
                  onClick={() => togglePlay(track)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm shrink-0 transition-all ${
                    playing && isCurrent
                      ? 'bg-accent text-white'
                      : 'bg-bg border border-border text-text hover:border-accent'
                  }`}
                  title={playing && isCurrent ? 'Pause' : 'Play focus loop'}
                >
                  {playing && isCurrent ? '⏸' : '▶'}
                </button>
              </div>

              <p className="text-sm text-muted leading-relaxed mb-5">
                {track.loopReason}
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={track.spotifySearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-3.5 py-1.5 rounded-full bg-bg border border-border text-muted hover:text-green-400 hover:border-green-400/50 transition-colors"
                >
                  Listen on Spotify ↗
                </a>
                <a
                  href={track.youtubeSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-3.5 py-1.5 rounded-full bg-bg border border-border text-muted hover:text-accent hover:border-accent/50 transition-colors"
                >
                  Listen on YouTube ↗
                </a>
              </div>
            </div>
          )
        })}
      </div>
    </WorldPageShell>
  )
}
