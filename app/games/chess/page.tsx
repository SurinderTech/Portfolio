'use client'
import { useEffect, useMemo, useState } from 'react'
import WorldPageShell from '@/app/components/WorldPageShell'
import {
  ChessState,
  Move,
  PIECE_UNICODE,
  applyMove,
  chooseBestMove,
  createInitialState,
  evaluateGameStatus,
  findKing,
  getLegalMovesForSquare,
  getMaterialScore,
} from '@/app/lib/chess'

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']

export default function ChessPage() {
  const [historyStack, setHistoryStack] = useState<ChessState[]>([createInitialState()])
  const [selected, setSelected] = useState<[number, number] | null>(null)
  const [mode, setMode] = useState<'ai' | 'pvp'>('ai')
  const [flipped, setFlipped] = useState(false)
  const [aiThinking, setAiThinking] = useState(false)

  const state = historyStack[historyStack.length - 1]
  const gameStatus = useMemo(() => evaluateGameStatus(state), [state])
  const material = useMemo(
    () => getMaterialScore(state.capturedByWhite, state.capturedByBlack),
    [state.capturedByWhite, state.capturedByBlack]
  )

  const legalMoves = useMemo<Move[]>(() => {
    if (!selected || gameStatus.status !== 'playing') return []
    if (mode === 'ai' && state.turn === 'b') return []
    return getLegalMovesForSquare(state, selected[0], selected[1])
  }, [selected, state, gameStatus.status, mode])

  const kingInCheckSq = useMemo(() => {
    if (gameStatus.status === 'playing' && gameStatus.inCheck) {
      return findKing(state.board, state.turn)
    }
    if (gameStatus.status === 'checkmate') {
      return findKing(state.board, state.turn)
    }
    return null
  }, [gameStatus, state.board, state.turn])

  // Trigger AI move when it's Black's turn in AI mode
  useEffect(() => {
    if (mode !== 'ai' || state.turn !== 'b' || gameStatus.status !== 'playing') return
    setAiThinking(true)
    const timer = setTimeout(() => {
      const best = chooseBestMove(state, 2)
      if (best) {
        const next = applyMove(state, best)
        setHistoryStack(prev => [...prev, next])
      }
      setAiThinking(false)
    }, 350)
    return () => clearTimeout(timer)
  }, [mode, state, gameStatus.status])

  const handleSquareClick = (r: number, c: number) => {
    if (gameStatus.status !== 'playing' || aiThinking) return
    if (mode === 'ai' && state.turn === 'b') return

    // If clicking a valid target square for the selected piece, make the move
    const matchedMove = legalMoves.find(m => m.to[0] === r && m.to[1] === c)
    if (matchedMove) {
      const next = applyMove(state, matchedMove)
      setHistoryStack(prev => [...prev, next])
      setSelected(null)
      return
    }

    // Otherwise select own piece
    const piece = state.board[r][c]
    if (piece && piece.color === state.turn) {
      if (selected && selected[0] === r && selected[1] === c) {
        setSelected(null)
      } else {
        setSelected([r, c])
      }
    } else {
      setSelected(null)
    }
  }

  const handleNewGame = () => {
    setHistoryStack([createInitialState()])
    setSelected(null)
    setAiThinking(false)
  }

  const handleUndo = () => {
    if (aiThinking || historyStack.length <= 1) return
    const stepsBack = mode === 'ai' && state.turn === 'w' && historyStack.length >= 3 ? 2 : 1
    setHistoryStack(prev => prev.slice(0, prev.length - stepsBack))
    setSelected(null)
  }

  const rows = flipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7]
  const cols = flipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7]

  const statusText =
    gameStatus.status === 'checkmate'
      ? `Checkmate! ${gameStatus.winner === 'w' ? 'White' : 'Black'} wins 🏆`
      : gameStatus.status === 'stalemate'
        ? 'Draw by Stalemate 🤝'
        : aiThinking
          ? 'Surinder AI Bot is thinking...'
          : `${state.turn === 'w' ? 'White' : 'Black'} to move${
              gameStatus.inCheck ? ' · Check!' : ''
            }`

  // Group history into pairs for clean chess notation display
  const movePairs: { moveNum: number; white: string; black?: string }[] = []
  for (let i = 0; i < state.history.length; i += 2) {
    movePairs.push({
      moveNum: i / 2 + 1,
      white: state.history[i],
      black: state.history[i + 1],
    })
  }

  return (
    <WorldPageShell
      label="GAMES ARENA · LIVE PLAYABLE"
      title="Chess"
      highlight="Arena"
      description="Play a real game of Chess right here — challenge my built-in tactical AI bot or switch to Pass & Play with full legal moves, castling, en passant, and promotion."
      backHref="/games"
      backLabel="Back to Games"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Chess Board */}
        <div className="lg:col-span-7 flex flex-col items-center">
          {/* Status bar */}
          <div className="w-full max-w-[540px] mb-4 px-4 py-3 rounded-xl bg-surface border border-border flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  gameStatus.status === 'checkmate'
                    ? 'bg-accent'
                    : aiThinking
                      ? 'bg-yellow-400 animate-pulse'
                      : 'bg-green-400'
                }`}
              />
              <span className="text-sm font-medium text-text">{statusText}</span>
            </div>
            <span className="text-xs font-mono text-muted">
              Moves: {state.history.length}
            </span>
          </div>

          {/* 8x8 Grid */}
          <div className="w-full max-w-[540px] aspect-square rounded-2xl overflow-hidden border-2 border-border shadow-2xl grid grid-cols-8 grid-rows-8 select-none">
            {rows.map(r =>
              cols.map(c => {
                const piece = state.board[r][c]
                const isLight = (r + c) % 2 === 0
                const isSelected = selected?.[0] === r && selected?.[1] === c
                const isTarget = legalMoves.some(m => m.to[0] === r && m.to[1] === c)
                const isLast =
                  (state.lastMove?.from[0] === r && state.lastMove?.from[1] === c) ||
                  (state.lastMove?.to[0] === r && state.lastMove?.to[1] === c)
                const isKingDanger =
                  kingInCheckSq?.[0] === r && kingInCheckSq?.[1] === c

                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => handleSquareClick(r, c)}
                    aria-label={`${FILES[c]}${8 - r}`}
                    className={`relative flex items-center justify-center text-3xl sm:text-4xl md:text-[42px] transition-colors ${
                      isKingDanger
                        ? 'bg-red-600/80'
                        : isSelected
                          ? 'bg-accent/55'
                          : isLast
                            ? isLight
                              ? 'bg-amber-200/35'
                              : 'bg-amber-500/30'
                            : isLight
                              ? 'bg-[#2a2a30] hover:bg-[#33333b]'
                              : 'bg-[#16161a] hover:bg-[#1e1e24]'
                    }`}
                  >
                    {/* Coordinates */}
                    {c === cols[0] && (
                      <span className="absolute top-0.5 left-1 text-[10px] font-mono text-muted/80">
                        {8 - r}
                      </span>
                    )}
                    {r === rows[rows.length - 1] && (
                      <span className="absolute bottom-0.5 right-1 text-[10px] font-mono text-muted/80">
                        {FILES[c]}
                      </span>
                    )}

                    {/* Legal move indicator */}
                    {isTarget && !piece && (
                      <span className="w-3.5 h-3.5 rounded-full bg-accent/70" />
                    )}
                    {isTarget && piece && (
                      <span className="absolute inset-1 rounded-full border-2 border-accent/80 pointer-events-none" />
                    )}

                    {piece && (
                      <span
                        className={`leading-none drop-shadow ${
                          piece.color === 'w'
                            ? 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]'
                            : 'text-[#e63946] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]'
                        }`}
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

        {/* Controls & Move History */}
        <div className="lg:col-span-5 space-y-5">
          {/* Mode & Actions */}
          <div className="rounded-2xl bg-surface border border-border p-6 space-y-5">
            <div>
              <p className="font-mono text-xs text-muted uppercase tracking-widest mb-3">
                Game Mode
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMode('ai')
                    handleNewGame()
                  }}
                  className={`py-2.5 px-4 rounded-xl text-sm font-medium border transition-all ${
                    mode === 'ai'
                      ? 'bg-accent text-[#06090F] border-accent'
                      : 'bg-bg text-muted border-border hover:text-text'
                  }`}
                >
                  🤖 vs AI Bot
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('pvp')
                    handleNewGame()
                  }}
                  className={`py-2.5 px-4 rounded-xl text-sm font-medium border transition-all ${
                    mode === 'pvp'
                      ? 'bg-accent text-[#06090F] border-accent'
                      : 'bg-bg text-muted border-border hover:text-text'
                  }`}
                >
                  👥 Pass & Play
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleNewGame}
                className="flex-1 py-2.5 px-4 rounded-xl bg-text text-bg text-sm font-semibold hover:bg-accent hover:text-white transition-all"
              >
                New Game
              </button>
              <button
                type="button"
                onClick={handleUndo}
                disabled={historyStack.length <= 1 || aiThinking}
                className="py-2.5 px-4 rounded-xl bg-bg border border-border text-sm text-muted hover:text-text disabled:opacity-40 transition-all"
              >
                ↩ Undo
              </button>
              <button
                type="button"
                onClick={() => setFlipped(f => !f)}
                className="py-2.5 px-4 rounded-xl bg-bg border border-border text-sm text-muted hover:text-text transition-all"
              >
                ⇅ Flip
              </button>
            </div>
          </div>

          {/* Captured Pieces */}
          <div className="rounded-2xl bg-surface border border-border p-6 space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs text-muted uppercase tracking-widest">
                Captured Material
              </p>
              {material.whiteAdv !== 0 && (
                <span className="text-xs font-mono text-accent">
                  {material.whiteAdv > 0
                    ? `White +${material.whiteAdv}`
                    : `Black +${Math.abs(material.whiteAdv)}`}
                </span>
              )}
            </div>
            <div className="space-y-2 text-lg">
              <div className="flex items-center gap-2 min-h-[28px] px-3 py-1 rounded-lg bg-bg border border-border/60">
                <span className="text-xs font-mono text-muted w-14">White:</span>
                <span className="text-[#e63946] tracking-wider">
                  {state.capturedByWhite.map((p, idx) => (
                    <span key={idx}>{PIECE_UNICODE[p.color][p.type]}</span>
                  ))}
                </span>
              </div>
              <div className="flex items-center gap-2 min-h-[28px] px-3 py-1 rounded-lg bg-bg border border-border/60">
                <span className="text-xs font-mono text-muted w-14">Black:</span>
                <span className="text-white tracking-wider">
                  {state.capturedByBlack.map((p, idx) => (
                    <span key={idx}>{PIECE_UNICODE[p.color][p.type]}</span>
                  ))}
                </span>
              </div>
            </div>
          </div>

          {/* Move History */}
          <div className="rounded-2xl bg-surface border border-border p-6">
            <p className="font-mono text-xs text-muted uppercase tracking-widest mb-3">
              Move History
            </p>
            {movePairs.length === 0 ? (
              <p className="text-sm text-muted">
                Click any White piece to start the match.
              </p>
            ) : (
              <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1 font-mono text-xs">
                {movePairs.map(pair => (
                  <div
                    key={pair.moveNum}
                    className="grid grid-cols-12 px-3 py-1.5 rounded-lg bg-bg border border-border/50"
                  >
                    <span className="col-span-2 text-muted">{pair.moveNum}.</span>
                    <span className="col-span-5 text-text">{pair.white}</span>
                    <span className="col-span-5 text-accent">{pair.black || ''}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </WorldPageShell>
  )
}
