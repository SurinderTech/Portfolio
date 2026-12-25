'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useAmbientAudio } from '../AudioContext'
import {
  ChessState,
  Move,
  PIECE_UNICODE,
  applyMove,
  chooseBestMove,
  createInitialState,
  evaluateGameStatus,
  getLegalMovesForSquare,
} from '@/app/lib/chess'
import {
  MusicTrack,
  booksList,
  defaultTracks,
  favoriteSingers,
} from '@/app/data/world'

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
const PLAYLIST_STORAGE_KEY = 'surinder_world_playlists_v1'

interface VaultPlaylist {
  id: string
  name: string
  tracks: MusicTrack[]
}

// Signature tactical puzzle: White to move and deliver mate-in-2 (Back-rank / Queen+Rook combo)
function createTacticalPuzzleState(): ChessState {
  const board: (import('@/app/lib/chess').Piece | null)[][] = Array.from(
    { length: 8 },
    () => Array(8).fill(null)
  )
  board[0][6] = { color: 'b', type: 'k' }
  board[1][5] = { color: 'b', type: 'p' }
  board[1][6] = { color: 'b', type: 'p' }
  board[1][7] = { color: 'b', type: 'p' }
  board[0][3] = { color: 'b', type: 'r' }
  board[4][3] = { color: 'w', type: 'q' }
  board[6][4] = { color: 'w', type: 'r' }
  board[7][6] = { color: 'w', type: 'k' }
  board[6][6] = { color: 'w', type: 'p' }
  board[6][7] = { color: 'w', type: 'p' }

  return {
    board,
    turn: 'w',
    castling: { wK: false, wQ: false, bK: false, bQ: false },
    enPassant: null,
    history: [],
    capturedByWhite: [],
    capturedByBlack: [],
    lastMove: null,
  }
}

export default function PersonalWorld() {
  const { setZone, setDucked, playClickSound } = useAmbientAudio()
  const [activeTab, setActiveTab] = useState<'chess' | 'music' | 'books'>('chess')

  // ── A. CHESS STATE ────────────────────────────────────────────────────────
  const [chessMode, setChessMode] = useState<'bot' | 'puzzle'>('bot')
  const [chessHistory, setChessHistory] = useState<ChessState[]>([
    createInitialState(),
  ])
  const [selectedSq, setSelectedSq] = useState<[number, number] | null>(null)
  const [botThinking, setBotThinking] = useState(false)

  const chessState = chessHistory[chessHistory.length - 1]
  const chessStatus = useMemo(() => evaluateGameStatus(chessState), [chessState])

  const legalMoves = useMemo<Move[]>(() => {
    if (!selectedSq || chessStatus.status !== 'playing') return []
    if (chessState.turn === 'b') return []
    return getLegalMovesForSquare(chessState, selectedSq[0], selectedSq[1])
  }, [selectedSq, chessState, chessStatus.status])

  useEffect(() => {
    if (chessState.turn !== 'b' || chessStatus.status !== 'playing') return
    setBotThinking(true)
    const timer = setTimeout(() => {
      const move = chooseBestMove(chessState, 2)
      if (move) {
        playClickSound()
        setChessHistory(prev => [...prev, applyMove(chessState, move)])
      }
      setBotThinking(false)
    }, 320)
    return () => clearTimeout(timer)
  }, [chessState, chessStatus.status, playClickSound])

  const handleSquareClick = (r: number, c: number) => {
    if (chessStatus.status !== 'playing' || botThinking || chessState.turn === 'b') {
      return
    }
    const move = legalMoves.find(m => m.to[0] === r && m.to[1] === c)
    if (move) {
      playClickSound()
      setChessHistory(prev => [...prev, applyMove(chessState, move)])
      setSelectedSq(null)
      return
    }
    const piece = chessState.board[r][c]
    if (piece && piece.color === 'w') {
      setSelectedSq(
        selectedSq && selectedSq[0] === r && selectedSq[1] === c ? null : [r, c]
      )
    } else {
      setSelectedSq(null)
    }
  }

  const switchChessMode = (nextMode: 'bot' | 'puzzle') => {
    setChessMode(nextMode)
    setSelectedSq(null)
    setBotThinking(false)
    setChessHistory([
      nextMode === 'bot' ? createInitialState() : createTacticalPuzzleState(),
    ])
  }

  // ── B. MUSIC VAULT STATE ──────────────────────────────────────────────────
  const [singerIdx, setSingerIdx] = useState(0)
  const [playlists, setPlaylists] = useState<VaultPlaylist[]>([
    { id: 'coding-loop', name: "Surinder's Loop", tracks: defaultTracks },
  ])
  const [activePlId, setActivePlId] = useState('coding-loop')
  const [currentTrack, setCurrentTrack] = useState<MusicTrack>(defaultTracks[0])
  const [isTrackPlaying, setIsTrackPlaying] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState<MusicTrack[]>([])
  const [searching, setSearching] = useState(false)
  const [newPlName, setNewPlName] = useState('')
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const activeSinger = favoriteSingers[singerIdx]
  const activePlaylist =
    playlists.find(p => p.id === activePlId) || playlists[0]

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PLAYLIST_STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as VaultPlaylist[]
        if (Array.isArray(parsed) && parsed.length > 0) {
          setPlaylists(parsed)
          setActivePlId(parsed[0].id)
        }
      }
    } catch {}
  }, [])

  const savePlaylists = (next: VaultPlaylist[]) => {
    setPlaylists(next)
    try {
      localStorage.setItem(PLAYLIST_STORAGE_KEY, JSON.stringify(next))
    } catch {}
  }

  const playSong = (track: MusicTrack) => {
    setCurrentTrack(track)
    setIsTrackPlaying(true)
    setDucked(true)
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.load()
        audioRef.current.play().catch(() => {
          setIsTrackPlaying(false)
          setDucked(false)
        })
      }
    }, 30)
  }

  const toggleTrackPlay = () => {
    const a = audioRef.current
    if (!a) return
    if (isTrackPlaying) {
      a.pause()
      setIsTrackPlaying(false)
      setDucked(false)
    } else {
      a.play()
        .then(() => {
          setIsTrackPlaying(true)
          setDucked(true)
        })
        .catch(() => {})
    }
  }

  const searchSongs = async (override?: string) => {
    const q = (override ?? searchTerm).trim()
    if (!q) return
    if (override !== undefined) setSearchTerm(override)
    setSearching(true)
    try {
      const res = await fetch(`/api/music/search?q=${encodeURIComponent(q)}`)
      const data = (await res.json()) as { tracks?: MusicTrack[] }
      setSearchResults(data.tracks || [])
    } catch {
      setSearchResults([])
    } finally {
      setSearching(false)
    }
  }

  const createPl = (e: React.FormEvent) => {
    e.preventDefault()
    const name = newPlName.trim()
    if (!name) return
    const id = `pl-${Date.now()}`
    const next = [...playlists, { id, name, tracks: [] }]
    savePlaylists(next)
    setActivePlId(id)
    setNewPlName('')
  }

  const addToActivePl = (track: MusicTrack) => {
    const next = playlists.map(pl => {
      if (pl.id !== activePlaylist.id) return pl
      if (pl.tracks.some(t => t.id === track.id)) return pl
      return { ...pl, tracks: [...pl.tracks, track] }
    })
    savePlaylists(next)
  }

  // ── C. PHYSICAL LIBRARY STATE ─────────────────────────────────────────────
  const [selectedBookId, setSelectedBookId] = useState(booksList[0].id)
  const selectedBook =
    booksList.find(b => b.id === selectedBookId) || booksList[0]

  useEffect(() => {
    if (activeTab === 'music') setZone('frequency')
    else if (activeTab === 'chess') setZone('arena')
  }, [activeTab, setZone])

  return (
    <section
      id="arena"
      className="py-24 border-t border-[rgba(56,189,248,0.14)]"
    >
      <audio
        ref={audioRef}
        src={currentTrack.previewUrl}
        onEnded={() => {
          setIsTrackPlaying(false)
          setDucked(false)
        }}
      />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Header + 3-Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="section-label mb-3">04 // ARENA &amp; PERSONAL VAULT</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em]">
              Taste, Strategy &amp;{' '}
              <span className="gradient-text">Mental Models</span>
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl glass-panel">
            {[
              { id: 'chess', label: 'A. Chess Arena ♟️' },
              { id: 'music', label: 'B. Coding Frequency 🎧' },
              { id: 'books', label: 'C. Physical Library 📚' },
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  setActiveTab(tab.id as 'chess' | 'music' | 'books')
                }
                className={`px-4 py-2.5 rounded-xl font-mono text-xs transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#00E5FF] text-[#06090F] font-bold'
                    : 'text-[#94A3B8] hover:text-[#E2E8F0]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ─── TAB A: THE CHESS ARENA ─── */}
        {activeTab === 'chess' && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="w-full max-w-[440px] mb-3 flex items-center justify-between font-mono text-xs">
                <span className="text-[#00E5FF]">
                  {chessStatus.status === 'checkmate'
                    ? `CHECKMATE! ${chessStatus.winner === 'w' ? 'WHITE' : 'BLACK'} WINS`
                    : chessStatus.status === 'stalemate'
                      ? 'STALEMATE'
                      : botThinking
                        ? 'MINI-BOT THINKING...'
                        : chessState.turn === 'w'
                          ? 'YOUR MOVE (WHITE)'
                          : 'BLACK TO MOVE'}
                </span>
                <span className="text-[#94A3B8]">
                  PLY: {chessState.history.length}
                </span>
              </div>

              <div className="w-full max-w-[440px] aspect-square rounded-2xl overflow-hidden border border-[#00E5FF]/35 grid grid-cols-8 grid-rows-8 shadow-[0_0_40px_rgba(0,229,255,0.12)] select-none">
                {Array.from({ length: 8 }).map((_, r) =>
                  Array.from({ length: 8 }).map((__, c) => {
                    const piece = chessState.board[r][c]
                    const light = (r + c) % 2 === 0
                    const isSel = selectedSq?.[0] === r && selectedSq?.[1] === c
                    const isTarget = legalMoves.some(
                      m => m.to[0] === r && m.to[1] === c
                    )
                    return (
                      <button
                        key={`${r}-${c}`}
                        type="button"
                        onClick={() => handleSquareClick(r, c)}
                        aria-label={`${FILES[c]}${8 - r}`}
                        className={`relative flex items-center justify-center text-2xl sm:text-3xl transition-colors ${
                          isSel
                            ? 'bg-[#00E5FF]/35'
                            : light
                              ? 'bg-[#121D2F] hover:bg-[#192840]'
                              : 'bg-[#080E1A] hover:bg-[#0E1728]'
                        }`}
                      >
                        {isTarget && !piece && (
                          <span className="w-3 h-3 rounded-full bg-[#00E5FF]/80 shadow-[0_0_10px_#00E5FF]" />
                        )}
                        {isTarget && piece && (
                          <span className="absolute inset-1 rounded-full border-2 border-[#00E5FF]" />
                        )}
                        {piece && (
                          <span
                            className={
                              piece.color === 'w'
                                ? 'text-[#E2E8F0] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]'
                                : 'text-[#00E5FF] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]'
                            }
                          >
                            {PIECE_UNICODE[piece.color][piece.type]}
                          </span>
                        )}
                      </button>
                    )
                  })
                )}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div>
                <span className="font-mono text-[11px] text-[#00E5FF] uppercase tracking-widest">
                  STRATEGY &amp; PATTERN RECOGNITION
                </span>
                <h3 className="font-display text-3xl font-bold mt-1">
                  Obsidian Chess Arena
                </h3>
                <p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">
                  Every move triggers tactile mechanical audio and legal cyan target squares. Switch between a live Mini-Bot match or solve a signature tactical combination.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => switchChessMode('bot')}
                  className={`px-4 py-2.5 rounded-xl font-mono text-xs border transition-all ${
                    chessMode === 'bot'
                      ? 'bg-[#00E5FF] text-[#06090F] border-[#00E5FF] font-bold'
                      : 'bg-[#06090F] text-[#94A3B8] border-[rgba(56,189,248,0.2)]'
                  }`}
                >
                  🤖 Play Mini-Bot
                </button>
                <button
                  type="button"
                  onClick={() => switchChessMode('puzzle')}
                  className={`px-4 py-2.5 rounded-xl font-mono text-xs border transition-all ${
                    chessMode === 'puzzle'
                      ? 'bg-[#00E5FF] text-[#06090F] border-[#00E5FF] font-bold'
                      : 'bg-[#06090F] text-[#94A3B8] border-[rgba(56,189,248,0.2)]'
                  }`}
                >
                  ⚡ Signature Tactical Puzzle
                </button>
                <button
                  type="button"
                  onClick={() => switchChessMode(chessMode)}
                  className="px-4 py-2.5 rounded-xl font-mono text-xs bg-[#06090F] border border-[rgba(56,189,248,0.2)] text-[#E2E8F0] hover:border-[#00E5FF]"
                >
                  ↻ Reset
                </button>
              </div>

              {chessMode === 'puzzle' && (
                <div className="p-4 rounded-2xl bg-[#06090F]/80 border border-[#00E5FF]/30 font-mono text-xs text-[#E2E8F0]">
                  <span className="text-[#00E5FF]">PUZZLE HINT:</span> White to move — combine the Queen &amp; Rook on the d-file / 8th rank!
                </div>
              )}

              <div className="p-4 rounded-2xl bg-[#06090F]/80 border border-[rgba(56,189,248,0.16)] font-mono text-xs text-[#94A3B8] max-h-28 overflow-y-auto">
                {chessState.history.length === 0
                  ? 'Click any White piece (bottom) to begin.'
                  : chessState.history.join(' · ')}
              </div>

              <Link
                href="/games/chess"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#00E5FF]/45 font-mono text-xs text-[#00E5FF] hover:bg-[#00E5FF] hover:text-[#06090F] transition-all"
              >
                Open Full Screen Arena &amp; Gaming Hub ↗
              </Link>
            </div>
          </div>
        )}

        {/* ─── TAB B: CODING FREQUENCY (MUSIC VAULT — TAYLOR, ARIANA, SELENA) ─── */}
        {activeTab === 'music' && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-8">
            {/* Singer Rack */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {favoriteSingers.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSingerIdx(idx)}
                      className={`px-3.5 py-1.5 rounded-full font-mono text-xs border transition-all ${
                        singerIdx === idx
                          ? 'bg-[#00E5FF] text-[#06090F] border-[#00E5FF] font-bold'
                          : 'bg-[#06090F] text-[#94A3B8] border-[rgba(56,189,248,0.2)]'
                      }`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>

                <div>
                  <p className="font-mono text-[10px] text-[#00E5FF] uppercase tracking-widest">
                    {activeSinger.vibe}
                  </p>
                  <h3 className="font-display text-3xl font-bold mt-1">
                    {activeSinger.name}
                  </h3>
                  <p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">
                    {activeSinger.whyOnLoop}
                  </p>
                </div>

                {/* Spinning Glass Vinyl + Active Player */}
                <div className="p-4 rounded-2xl bg-[#06090F]/85 border border-[rgba(56,189,248,0.22)] flex items-center gap-4">
                  <div
                    className={`w-16 h-16 rounded-full overflow-hidden border-2 border-[#00E5FF] shrink-0 ${
                      isTrackPlaying ? 'animate-spin-slow' : ''
                    }`}
                  >
                    <img
                      src={currentTrack.artwork}
                      alt={currentTrack.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] text-[#10B981]">
                      {isTrackPlaying ? '● SPINNING LIVE' : 'STANDBY DECK'}
                    </p>
                    <p className="font-display text-base font-bold truncate">
                      {currentTrack.title}
                    </p>
                    <p className="text-xs text-[#94A3B8] truncate">
                      {currentTrack.artist}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={toggleTrackPlay}
                    className="px-4 py-2 rounded-xl bg-[#00E5FF] text-[#06090F] font-mono text-xs font-bold shrink-0"
                  >
                    {isTrackPlaying ? '⏸' : '▶'}
                  </button>
                </div>
              </div>

              {/* 3 Real Concert Photos for Selected Singer */}
              <div className="lg:col-span-7 grid grid-cols-3 gap-3">
                {activeSinger.photos.map((src, i) => (
                  <div
                    key={src}
                    className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[rgba(56,189,248,0.22)] bg-[#06090F] group"
                  >
                    <img
                      src={src}
                      alt={`${activeSinger.name} ${i + 1}`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Live Song Search + Custom Playlist Builder */}
            <div className="pt-6 border-t border-[rgba(56,189,248,0.14)] grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-3">
                <form
                  onSubmit={e => {
                    e.preventDefault()
                    searchSongs()
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    placeholder="Search any song (Taylor Swift, Ariana Grande, Selena Gomez...)"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-[#06090F] border border-[rgba(56,189,248,0.22)] text-sm text-[#E2E8F0] placeholder:text-[#94A3B8]/60 focus:outline-none focus:border-[#00E5FF]"
                  />
                  <button
                    type="submit"
                    disabled={searching}
                    className="px-5 py-2.5 rounded-xl bg-[#00E5FF] text-[#06090F] font-mono text-xs font-bold"
                  >
                    {searching ? '...' : 'SEARCH'}
                  </button>
                </form>

                <div className="flex flex-wrap gap-2">
                  {[
                    'Taylor Swift Cruel Summer',
                    'Ariana Grande 7 rings',
                    'Selena Gomez Calm Down',
                  ].map(q => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => searchSongs(q)}
                      className="pill text-[11px]"
                    >
                      ▶ {q}
                    </button>
                  ))}
                </div>

                {searchResults.length > 0 && (
                  <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                    {searchResults.map(t => (
                      <div
                        key={t.id}
                        className="p-2.5 rounded-xl bg-[#06090F]/85 border border-[rgba(56,189,248,0.16)] flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={t.artwork}
                            alt={t.title}
                            className="w-9 h-9 rounded object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold truncate">{t.title}</p>
                            <p className="text-[11px] text-[#94A3B8] truncate">{t.artist}</p>
                          </div>
                        </div>
                        <div className="flex gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => playSong(t)}
                            className="px-2.5 py-1 rounded bg-[#00E5FF] text-[#06090F] font-mono text-[10px] font-bold"
                          >
                            ▶
                          </button>
                          <button
                            type="button"
                            onClick={() => addToActivePl(t)}
                            className="px-2.5 py-1 rounded border border-[rgba(56,189,248,0.25)] font-mono text-[10px] text-[#E2E8F0]"
                          >
                            + Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 space-y-3">
                <form onSubmit={createPl} className="flex gap-2">
                  <input
                    type="text"
                    value={newPlName}
                    onChange={e => setNewPlName(e.target.value)}
                    placeholder="Make new playlist..."
                    className="flex-1 px-3.5 py-2 rounded-xl bg-[#06090F] border border-[rgba(56,189,248,0.22)] text-xs text-[#E2E8F0]"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-xl border border-[#00E5FF]/50 font-mono text-xs text-[#00E5FF]"
                  >
                    + Create
                  </button>
                </form>

                <div className="flex flex-wrap gap-1.5">
                  {playlists.map(pl => (
                    <button
                      key={pl.id}
                      type="button"
                      onClick={() => setActivePlId(pl.id)}
                      className={`px-3 py-1 rounded-full font-mono text-[10px] border ${
                        pl.id === activePlaylist.id
                          ? 'bg-[#00E5FF] text-[#06090F] border-[#00E5FF] font-bold'
                          : 'bg-[#06090F] text-[#94A3B8] border-[rgba(56,189,248,0.2)]'
                      }`}
                    >
                      {pl.name} ({pl.tracks.length})
                    </button>
                  ))}
                </div>

                <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
                  {activePlaylist.tracks.slice(0, 6).map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => playSong(t)}
                      className="w-full p-2 rounded-lg bg-[#06090F]/75 border border-[rgba(56,189,248,0.12)] hover:border-[#00E5FF]/50 flex items-center justify-between text-left"
                    >
                      <span className="text-xs truncate text-[#E2E8F0]">
                        ▶ {t.title} —{' '}
                        <span className="text-[#94A3B8]">{t.artist}</span>
                      </span>
                    </button>
                  ))}
                </div>

                <Link
                  href="/music"
                  className="inline-block font-mono text-xs text-[#00E5FF] hover:underline"
                >
                  Open Full Music Studio &amp; Playlist Deck ↗
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ─── TAB C: PHYSICAL LIBRARY (3D BOOK SPINE SHELF + REAL COVERS) ─── */}
        {activeTab === 'books' && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-8">
            {/* Interactive 3D Book Spine Shelf */}
            <div className="flex gap-3 overflow-x-auto pb-3 items-end">
              {booksList.map(book => {
                const active = book.id === selectedBook.id
                return (
                  <motion.button
                    key={book.id}
                    type="button"
                    onClick={() => setSelectedBookId(book.id)}
                    animate={{ y: active ? -14 : 0 }}
                    whileHover={{ y: -10 }}
                    className={`shrink-0 w-24 sm:w-28 rounded-xl overflow-hidden border-2 transition-all text-left bg-[#06090F] ${
                      active
                        ? 'border-[#00E5FF] shadow-[0_0_25px_rgba(0,229,255,0.28)]'
                        : 'border-[rgba(56,189,248,0.2)] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-white">
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-2">
                      <p className="font-mono text-[10px] text-[#E2E8F0] truncate">
                        {book.title}
                      </p>
                    </div>
                  </motion.button>
                )
              })}
            </div>

            {/* Pulled-Out Book Glass Note Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4 border-t border-[rgba(56,189,248,0.14)]">
              <div className="lg:col-span-4 flex justify-center">
                <div className="w-52 aspect-[3/4] rounded-2xl overflow-hidden border border-[#00E5FF]/40 shadow-[12px_18px_40px_rgba(0,0,0,0.8)] bg-white">
                  <img
                    src={selectedBook.coverImage}
                    alt={selectedBook.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span style={{ color: selectedBook.accent }}>
                    {selectedBook.category}
                  </span>
                  <span className="text-[#94A3B8]">•</span>
                  <span className="text-[#94A3B8]">by {selectedBook.author}</span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-bold">
                  {selectedBook.title}
                </h3>

                <blockquote className="p-4 rounded-xl bg-[#06090F]/85 border-l-2 border-[#00E5FF] text-sm italic text-[#E2E8F0]">
                  &ldquo;{selectedBook.quote}&rdquo;
                </blockquote>

                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  <span className="font-mono text-xs text-[#00E5FF]">
                    HOW IT APPLIED TO MY BUILDS:{' '}
                  </span>
                  {selectedBook.howItChangedMe}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {selectedBook.chapters.map(c => (
                    <span key={c.step} className="pill text-[11px]">
                      {c.step}: {c.metric}
                    </span>
                  ))}
                </div>

                <Link
                  href="/books"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00E5FF] text-[#06090F] font-mono text-xs font-bold"
                >
                  Open Full Visual Book Walkthroughs ↗
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
