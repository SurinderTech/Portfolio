'use client'
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'

export type AudioZone = 'hero' | 'work' | 'arena' | 'frequency' | 'logs'

interface AmbientAudioContextValue {
  isAmbientOn: boolean
  toggleAmbient: () => void
  zone: AudioZone
  setZone: (zone: AudioZone) => void
  isDucked: boolean
  setDucked: (ducked: boolean) => void
  eqLevels: [number, number, number, number]
  playClickSound: () => void
  paletteOpen: boolean
  setPaletteOpen: React.Dispatch<React.SetStateAction<boolean>>
  contactOpen: boolean
  setContactOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const AmbientAudioContext = createContext<AmbientAudioContextValue | null>(null)

export function AmbientAudioProvider({ children }: { children: React.ReactNode }) {
  const [isAmbientOn, setIsAmbientOn] = useState(false)
  const [zone, setZone] = useState<AudioZone>('hero')
  const [isDucked, setDucked] = useState(false)
  const [eqLevels, setEqLevels] = useState<[number, number, number, number]>([
    0.25, 0.25, 0.25, 0.25,
  ])
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)

  const ctxRef = useRef<AudioContext | null>(null)
  const masterGainRef = useRef<GainNode | null>(null)
  const filterRef = useRef<BiquadFilterNode | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const pulseTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const rafRef = useRef<number | null>(null)
  const zoneRef = useRef<AudioZone>('hero')

  useEffect(() => {
    zoneRef.current = zone
  }, [zone])

  // Global Cmd/Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen(prev => !prev)
      } else if (e.key === 'Escape') {
        setPaletteOpen(false)
        setContactOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const stopEngine = useCallback(() => {
    if (pulseTimerRef.current) {
      clearInterval(pulseTimerRef.current)
      pulseTimerRef.current = null
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    const ctx = ctxRef.current
    const gain = masterGainRef.current
    if (ctx && gain) {
      try {
        gain.gain.cancelScheduledValues(ctx.currentTime)
        gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25)
      } catch {}
      setTimeout(() => {
        ctx.close().catch(() => {})
      }, 450)
    }
    ctxRef.current = null
    masterGainRef.current = null
    filterRef.current = null
    analyserRef.current = null
    setIsAmbientOn(false)
    setEqLevels([0.22, 0.22, 0.22, 0.22])
  }, [])

  const startEngine = useCallback(() => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext
    if (!AudioCtx) return

    const ctx = new AudioCtx()
    ctxRef.current = ctx

    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime)
    masterGain.gain.linearRampToValueAtTime(
      isDucked ? 0.02 : 0.16,
      ctx.currentTime + 2.0
    )
    masterGainRef.current = masterGain

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(680, ctx.currentTime)
    filterRef.current = filter

    const analyser = ctx.createAnalyser()
    analyser.fftSize = 32
    analyserRef.current = analyser

    filter.connect(masterGain)
    masterGain.connect(analyser)
    analyser.connect(ctx.destination)

    // Warm obsidian pad oscillators (A minor 9 ambient chord)
    const baseFreqs = [110, 164.81, 220, 261.63]
    baseFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const oscGain = ctx.createGain()
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle'
      osc.frequency.setValueAtTime(freq, ctx.currentTime)
      oscGain.gain.setValueAtTime(0.08 / (idx + 1), ctx.currentTime)
      osc.connect(oscGain)
      oscGain.connect(filter)
      osc.start()
    })

    // Subtle zone-reactive pulse (ticking felt-piano overtone in Chess Arena)
    let step = 0
    pulseTimerRef.current = setInterval(() => {
      if (!ctxRef.current || !filterRef.current) return
      const currentZone = zoneRef.current
      if (currentZone !== 'arena' && currentZone !== 'frequency') return

      const now = ctxRef.current.currentTime
      const osc = ctxRef.current.createOscillator()
      const g = ctxRef.current.createGain()
      const notes =
        currentZone === 'arena'
          ? [329.63, 392.0, 440.0, 523.25]
          : [220, 261.63, 329.63, 392.0]
      osc.type = 'sine'
      osc.frequency.setValueAtTime(notes[step % notes.length], now)
      g.gain.setValueAtTime(0.0001, now)
      g.gain.exponentialRampToValueAtTime(0.035, now + 0.04)
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.9)
      osc.connect(g)
      g.connect(filterRef.current)
      osc.start(now)
      osc.stop(now + 1.0)
      step += 1
    }, 1100)

    // Real-time AnalyserNode loop for 4-bar HUD equalizer
    const dataArray = new Uint8Array(analyser.frequencyBinCount)
    const tickEq = () => {
      if (!analyserRef.current) return
      analyserRef.current.getByteFrequencyData(dataArray)
      const b0 = Math.max(0.22, Math.min(1, (dataArray[1] || 40) / 140))
      const b1 = Math.max(0.28, Math.min(1, (dataArray[3] || 55) / 140))
      const b2 = Math.max(0.24, Math.min(1, (dataArray[5] || 48) / 140))
      const b3 = Math.max(0.2, Math.min(1, (dataArray[7] || 36) / 140))
      setEqLevels([b0, b1, b2, b3])
      rafRef.current = requestAnimationFrame(tickEq)
    }
    rafRef.current = requestAnimationFrame(tickEq)

    setIsAmbientOn(true)
  }, [isDucked])

  // Zone crossfade modulation
  useEffect(() => {
    const ctx = ctxRef.current
    const filter = filterRef.current
    if (!ctx || !filter || !isAmbientOn) return

    const targetCutoff =
      zone === 'frequency'
        ? 2400
        : zone === 'arena'
          ? 1250
          : zone === 'work'
            ? 820
            : 680

    try {
      filter.frequency.setTargetAtTime(targetCutoff, ctx.currentTime, 0.4)
    } catch {}
  }, [zone, isAmbientOn])

  // Auto-ducking when demo/music player plays
  useEffect(() => {
    const ctx = ctxRef.current
    const gain = masterGainRef.current
    if (!ctx || !gain || !isAmbientOn) return
    try {
      gain.gain.setTargetAtTime(isDucked ? 0.02 : 0.16, ctx.currentTime, 0.25)
    } catch {}
  }, [isDucked, isAmbientOn])

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current) clearInterval(pulseTimerRef.current)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      if (ctxRef.current) ctxRef.current.close().catch(() => {})
    }
  }, [])

  const toggleAmbient = useCallback(() => {
    if (isAmbientOn) stopEngine()
    else startEngine()
  }, [isAmbientOn, startEngine, stopEngine])

  const playClickSound = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext
      if (!AudioCtx) return
      const ctx = ctxRef.current || new AudioCtx()
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(620, now)
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.045)
      g.gain.setValueAtTime(0.08, now)
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.05)
      osc.connect(g)
      g.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.06)
      if (!ctxRef.current) {
        setTimeout(() => ctx.close().catch(() => {}), 150)
      }
    } catch {}
  }, [])

  return (
    <AmbientAudioContext.Provider
      value={{
        isAmbientOn,
        toggleAmbient,
        zone,
        setZone,
        isDucked,
        setDucked,
        eqLevels,
        playClickSound,
        paletteOpen,
        setPaletteOpen,
        contactOpen,
        setContactOpen,
      }}
    >
      {children}
    </AmbientAudioContext.Provider>
  )
}

export function useAmbientAudio() {
  const ctx = useContext(AmbientAudioContext)
  if (!ctx) {
    throw new Error('useAmbientAudio must be used inside AmbientAudioProvider')
  }
  return ctx
}
