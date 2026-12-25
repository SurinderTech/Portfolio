'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import WorldPageShell from '@/app/components/WorldPageShell'
import {
  MusicTrack,
  defaultTracks,
  favoriteSingers,
} from '@/app/data/world'

interface UserPlaylist {
  id: string
  name: string
  tracks: MusicTrack[]
}

const STORAGE_KEY = 'surinder_world_playlists_v1'

const initialPlaylists: UserPlaylist[] = [
  {
    id: 'coding-loop',
    name: "Surinder's Coding Loop",
    tracks: defaultTracks,
  },
  {
    id: 'taylor-era',
    name: 'Taylor Swift · Midnights Mode',
    tracks: defaultTracks.filter(t => t.artist.includes('Taylor Swift')),
  },
]

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s < 10 ? '0' : ''}${s}`
}

export default function MusicPage() {
  const [selectedSingerIdx, setSelectedSingerIdx] = useState(0)
  const [playlists, setPlaylists] = useState<UserPlaylist[]>(initialPlaylists)
  const [activePlaylistId, setActivePlaylistId] = useState<string>('coding-loop')
  const [currentTrack, setCurrentTrack] = useState<MusicTrack>(defaultTracks[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [loopOne, setLoopOne] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(30)
  const [volume, setVolume] = useState(0.8)

  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<MusicTrack[]>([])
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState('')

  const [newPlaylistName, setNewPlaylistName] = useState('')
  const [hydrated, setHydrated] = useState(false)

  const audioRef = useRef<HTMLAudioElement | null>(null)

  const activeSinger = favoriteSingers[selectedSingerIdx]
  const activePlaylist =
    playlists.find(p => p.id === activePlaylistId) || playlists[0]

  // Load saved playlists from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as UserPlaylist[]
        if (Array.isArray(parsed) && parsed.length > 0) {
          setPlaylists(parsed)
          setActivePlaylistId(parsed[0].id)
          if (parsed[0].tracks.length > 0) {
            setCurrentTrack(parsed[0].tracks[0])
          }
        }
      }
    } catch {}
    setHydrated(true)
  }, [])

  // Persist playlists
  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(playlists))
    } catch {}
  }, [playlists, hydrated])

  // Keep audio volume synced
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const playTrack = (track: MusicTrack) => {
    setCurrentTrack(track)
    setCurrentTime(0)
    setIsPlaying(true)
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.load()
        audioRef.current.play().catch(() => setIsPlaying(false))
      }
    }, 30)
  }

  const togglePlayPause = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false))
    }
  }

  const playNext = () => {
    const list = activePlaylist.tracks
    if (list.length === 0) return
    const idx = list.findIndex(t => t.id === currentTrack.id)
    const next = list[(idx + 1) % list.length]
    playTrack(next)
  }

  const playPrev = () => {
    const list = activePlaylist.tracks
    if (list.length === 0) return
    const idx = list.findIndex(t => t.id === currentTrack.id)
    const prev = list[(idx - 1 + list.length) % list.length]
    playTrack(prev)
  }

  const runSearch = async (queryOverride?: string) => {
    const q = (queryOverride ?? searchQuery).trim()
    if (!q) return
    if (queryOverride !== undefined) setSearchQuery(queryOverride)
    setSearching(true)
    setSearchError('')
    try {
      const res = await fetch(`/api/music/search?q=${encodeURIComponent(q)}`)
      const data = (await res.json()) as { tracks?: MusicTrack[]; error?: string }
      if (!res.ok) {
        setSearchError(data.error || 'Could not reach music search right now.')
        setSearchResults([])
      } else {
        setSearchResults(data.tracks || [])
      }
    } catch {
      setSearchError('Network error while searching songs.')
    } finally {
      setSearching(false)
    }
  }

  const handleCreatePlaylist = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = newPlaylistName.trim()
    if (!trimmed) return
    const id = `pl-${Date.now()}`
    const created: UserPlaylist = { id, name: trimmed, tracks: [] }
    setPlaylists(prev => [...prev, created])
    setActivePlaylistId(id)
    setNewPlaylistName('')
  }

  const addTrackToActivePlaylist = (track: MusicTrack) => {
    setPlaylists(prev =>
      prev.map(pl => {
        if (pl.id !== activePlaylistId) return pl
        if (pl.tracks.some(t => t.id === track.id)) return pl
        return { ...pl, tracks: [...pl.tracks, track] }
      })
    )
  }

  const removeTrackFromActivePlaylist = (trackId: string) => {
    setPlaylists(prev =>
      prev.map(pl => {
        if (pl.id !== activePlaylistId) return pl
        return { ...pl, tracks: pl.tracks.filter(t => t.id !== trackId) }
      })
    )
  }

  const deletePlaylist = (id: string) => {
    if (playlists.length <= 1) return
    const nextList = playlists.filter(p => p.id !== id)
    setPlaylists(nextList)
    if (activePlaylistId === id && nextList[0]) {
      setActivePlaylistId(nextList[0].id)
    }
  }

  return (
    <WorldPageShell
      label="MY WORLD · MUSIC & LIVE PLAYER"
      title="Singers, Search &"
      highlight="Coding Playlists"
      description="Taylor Swift, Ariana Grande, and Selena Gomez on loop during late-night builds. Search any song live, listen right here, and create your own custom playlists."
    >
      {/* Hidden HTML5 Audio Engine */}
      <audio
        ref={audioRef}
        src={currentTrack.previewUrl}
        loop={loopOne}
        onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime || 0)}
        onLoadedMetadata={() => setDuration(audioRef.current?.duration || 30)}
        onEnded={() => {
          if (!loopOne) playNext()
        }}
      />

      {/* 1. FAVOURITE SINGERS GALLERY & SPOTLIGHT */}
      <div className="mb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <p className="font-mono text-xs text-accent uppercase tracking-widest">
              FAVOURITE SINGERS ON LOOP
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
              The Voices Behind Late-Night Shipping
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {favoriteSingers.map((singer, idx) => (
              <button
                key={singer.id}
                type="button"
                onClick={() => setSelectedSingerIdx(idx)}
                className={`px-4 py-2 rounded-full text-xs font-mono border transition-all ${
                  idx === selectedSingerIdx
                    ? 'bg-accent text-[#06090F] border-accent'
                    : 'bg-surface text-muted border-border hover:text-text'
                }`}
              >
                {singer.name}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={activeSinger.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-3xl border border-border bg-surface p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span
                className="inline-block text-xs font-mono px-3 py-1 rounded-full bg-bg border border-border"
                style={{ color: activeSinger.accent }}
              >
                {activeSinger.vibe}
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-black">
                {activeSinger.name}
              </h3>
              <p className="text-xs font-mono text-muted">{activeSinger.eraTitle}</p>
              <p className="text-sm text-muted leading-relaxed">
                {activeSinger.whyOnLoop}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeSinger.signatureTracks.map(song => (
                  <button
                    key={song}
                    type="button"
                    onClick={() => runSearch(`${activeSinger.name} ${song}`)}
                    className="pill text-xs cursor-pointer"
                    title={`Search & listen to ${song}`}
                  >
                    ▶ {song}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => runSearch(activeSinger.name)}
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-[#06090F] text-xs font-semibold hover:bg-accent/90 transition-all"
              >
                🔍 Load Live {activeSinger.name} Songs →
              </button>
            </div>

            {/* 3 Concert Photos Grid */}
            <div className="lg:col-span-7 grid grid-cols-3 gap-3">
              {activeSinger.photos.map((src, i) => (
                <div
                  key={src}
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-border bg-bg group"
                >
                  <img
                    src={src}
                    alt={`${activeSinger.name} live ${i + 1}`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* 2. LIVE PLAYER + LIVE SONG SEARCH + PLAYLIST BUILDER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Live Player + Search */}
        <div className="lg:col-span-7 space-y-6">
          {/* Now Playing Audio Deck */}
          <div className="rounded-3xl border border-accent/40 bg-gradient-to-br from-red-900/20 via-surface to-purple-900/20 p-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row gap-5 items-center">
              <div className="relative w-28 h-28 rounded-2xl overflow-hidden border border-border shrink-0 bg-bg">
                <img
                  src={currentTrack.artwork}
                  alt={currentTrack.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 w-full min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-accent">
                    <span
                      className={`w-2 h-2 rounded-full bg-accent ${
                        isPlaying ? 'animate-pulse' : ''
                      }`}
                    />
                    {isPlaying ? 'NOW PLAYING LIVE' : 'READY TO PLAY'}
                  </span>
                  <span className="text-[11px] font-mono text-muted truncate">
                    {currentTrack.album}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold truncate">
                  {currentTrack.title}
                </h3>
                <p className="text-sm text-muted truncate mb-4">
                  {currentTrack.artist}
                </p>

                {/* Scrubber */}
                <div className="flex items-center gap-2.5 text-[11px] font-mono text-muted mb-4">
                  <span>{formatTime(currentTime)}</span>
                  <input
                    type="range"
                    min={0}
                    max={duration || 30}
                    step={0.1}
                    value={currentTime}
                    onChange={e => {
                      const t = Number(e.target.value)
                      setCurrentTime(t)
                      if (audioRef.current) audioRef.current.currentTime = t
                    }}
                    className="flex-1 accent-[#e63946] cursor-pointer"
                  />
                  <span>{formatTime(duration)}</span>
                </div>

                {/* Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={playPrev}
                      className="w-9 h-9 rounded-full bg-bg border border-border text-text hover:border-accent flex items-center justify-center text-xs"
                      title="Previous track"
                    >
                      ⏮
                    </button>
                    <button
                      type="button"
                      onClick={togglePlayPause}
                      className="px-5 py-2 rounded-full bg-accent text-[#06090F] text-sm font-semibold hover:bg-accent/90 transition-all"
                    >
                      {isPlaying ? '⏸ Pause' : '▶ Play'}
                    </button>
                    <button
                      type="button"
                      onClick={playNext}
                      className="w-9 h-9 rounded-full bg-bg border border-border text-text hover:border-accent flex items-center justify-center text-xs"
                      title="Next track"
                    >
                      ⏭
                    </button>
                    <button
                      type="button"
                      onClick={() => setLoopOne(v => !v)}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-colors ${
                        loopOne
                          ? 'bg-accent/20 border-accent text-accent'
                          : 'bg-bg border-border text-muted hover:text-text'
                      }`}
                      title="Loop current song"
                    >
                      ↻ {loopOne ? 'Looping 1' : 'Loop'}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span>🔊</span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={volume}
                      onChange={e => setVolume(Number(e.target.value))}
                      className="w-20 accent-[#e63946] cursor-pointer"
                      aria-label="Volume"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Live Song Search */}
          <div className="rounded-3xl border border-border bg-surface p-6 space-y-4">
            <div>
              <p className="font-mono text-xs text-accent uppercase tracking-widest mb-1">
                LIVE SONG SEARCH
              </p>
              <h3 className="font-display text-2xl font-bold">
                Search Any Song &amp; Listen Live
              </h3>
              <p className="text-xs text-muted mt-1">
                Search Taylor Swift, Ariana Grande, Selena Gomez, or any artist worldwide — play immediately or add to your custom playlist.
              </p>
            </div>

            <form
              onSubmit={e => {
                e.preventDefault()
                runSearch()
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search song or artist (e.g. Lover Taylor Swift, positions Ariana...)"
                className="flex-1 px-4 py-3 rounded-xl bg-bg border border-border text-sm text-text placeholder:text-muted focus:outline-none focus:border-accent"
              />
              <button
                type="submit"
                disabled={searching}
                className="px-6 py-3 rounded-xl bg-accent text-[#06090F] text-sm font-semibold hover:bg-accent/90 disabled:opacity-50 transition-all"
              >
                {searching ? 'Searching...' : 'Search'}
              </button>
            </form>

            {/* Quick search chips */}
            <div className="flex flex-wrap gap-2">
              {[
                'Taylor Swift Lover',
                'Ariana Grande positions',
                'Selena Gomez Wolves',
                'Taylor Swift Style',
                'The Weeknd Blinding Lights',
              ].map(chip => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => runSearch(chip)}
                  className="text-[11px] font-mono px-3 py-1 rounded-full bg-bg border border-border text-muted hover:text-accent hover:border-accent transition-colors"
                >
                  🔍 {chip}
                </button>
              ))}
            </div>

            {searchError && (
              <p className="text-xs text-accent font-mono">{searchError}</p>
            )}

            {searchResults.length > 0 && (
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1 pt-2">
                {searchResults.map(track => {
                  const isCurrent = currentTrack.id === track.id
                  const alreadyInPlaylist = activePlaylist.tracks.some(
                    t => t.id === track.id
                  )
                  return (
                    <div
                      key={track.id}
                      className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                        isCurrent
                          ? 'bg-accent/10 border-accent/60'
                          : 'bg-bg border-border/70'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={track.artwork}
                          alt={track.title}
                          className="w-11 h-11 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-text truncate">
                            {track.title}
                          </p>
                          <p className="text-xs text-muted truncate">
                            {track.artist} · {track.album}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => playTrack(track)}
                          className="px-3 py-1.5 rounded-lg bg-accent text-[#06090F] text-xs font-semibold hover:bg-accent/90"
                        >
                          {isCurrent && isPlaying ? 'Playing' : '▶ Play'}
                        </button>
                        <button
                          type="button"
                          onClick={() => addTrackToActivePlaylist(track)}
                          disabled={alreadyInPlaylist}
                          className="px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-mono text-text hover:border-accent disabled:opacity-45"
                        >
                          {alreadyInPlaylist ? 'Added ✓' : '+ Playlist'}
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right: Custom Playlist Maker & Active Queue */}
        <div className="lg:col-span-5 rounded-3xl border border-border bg-surface p-6 space-y-5">
          <div>
            <p className="font-mono text-xs text-accent uppercase tracking-widest mb-1">
              MAKE YOUR PLAYLIST
            </p>
            <h3 className="font-display text-2xl font-bold">
              Playlists ({playlists.length})
            </h3>
          </div>

          {/* Create new playlist */}
          <form onSubmit={handleCreatePlaylist} className="flex gap-2">
            <input
              type="text"
              value={newPlaylistName}
              onChange={e => setNewPlaylistName(e.target.value)}
              placeholder="New playlist name..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-bg border border-border text-xs text-text placeholder:text-muted focus:outline-none focus:border-accent"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-text text-bg text-xs font-semibold hover:bg-accent hover:text-white transition-colors"
            >
              + Create
            </button>
          </form>

          {/* Playlist tabs */}
          <div className="flex flex-wrap gap-2">
            {playlists.map(pl => {
              const active = pl.id === activePlaylist.id
              return (
                <div key={pl.id} className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setActivePlaylistId(pl.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono border transition-all ${
                      active
                        ? 'bg-accent text-[#06090F] border-accent'
                        : 'bg-bg text-muted border-border hover:text-text'
                    }`}
                  >
                    {pl.name} ({pl.tracks.length})
                  </button>
                  {playlists.length > 1 && (
                    <button
                      type="button"
                      onClick={() => deletePlaylist(pl.id)}
                      className="text-[10px] text-muted hover:text-accent px-1"
                      title={`Delete ${pl.name}`}
                    >
                      ✕
                    </button>
                  )}
                </div>
              )
            })}
          </div>

          {/* Active playlist tracks */}
          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
            {activePlaylist.tracks.length === 0 ? (
              <div className="p-6 rounded-2xl bg-bg border border-border/60 text-center text-xs text-muted">
                This playlist is empty — search any song on the left and click{' '}
                <span className="text-accent font-mono">+ Playlist</span> to add it!
              </div>
            ) : (
              activePlaylist.tracks.map((track, idx) => {
                const isCurrent = currentTrack.id === track.id
                return (
                  <div
                    key={track.id}
                    className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                      isCurrent
                        ? 'bg-accent/10 border-accent/60'
                        : 'bg-bg border-border/60 hover:border-border'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => playTrack(track)}
                      className="flex items-center gap-3 min-w-0 flex-1 text-left"
                    >
                      <span className="text-[11px] font-mono text-muted w-4">
                        {isCurrent && isPlaying ? '▶' : idx + 1}
                      </span>
                      <img
                        src={track.artwork}
                        alt={track.title}
                        className="w-10 h-10 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-text truncate">
                          {track.title}
                        </p>
                        <p className="text-xs text-muted truncate">{track.artist}</p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => removeTrackFromActivePlaylist(track.id)}
                      className="text-xs text-muted hover:text-accent px-2 py-1"
                      title="Remove from playlist"
                    >
                      ✕
                    </button>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>
    </WorldPageShell>
  )
}
