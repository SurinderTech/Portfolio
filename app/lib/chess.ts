export type Color = 'w' | 'b'
export type PieceType = 'p' | 'n' | 'b' | 'r' | 'q' | 'k'

export interface Piece {
  color: Color
  type: PieceType
}

export interface CastlingRights {
  wK: boolean
  wQ: boolean
  bK: boolean
  bQ: boolean
}

export interface Move {
  from: [number, number]
  to: [number, number]
  promotion?: PieceType
  enPassant?: boolean
  castling?: 'K' | 'Q'
  captured?: Piece | null
  notation?: string
}

export interface ChessState {
  board: (Piece | null)[][]
  turn: Color
  castling: CastlingRights
  enPassant: [number, number] | null
  history: string[]
  capturedByWhite: Piece[]
  capturedByBlack: Piece[]
  lastMove: { from: [number, number]; to: [number, number] } | null
}

const PIECE_VALUES: Record<PieceType, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']

export const PIECE_UNICODE: Record<Color, Record<PieceType, string>> = {
  w: { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' },
  b: { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' },
}

export function createInitialState(): ChessState {
  const empty = () => Array(8).fill(null) as (Piece | null)[]
  const board: (Piece | null)[][] = Array.from({ length: 8 }, empty)
  const backRank: PieceType[] = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r']

  for (let c = 0; c < 8; c++) {
    board[0][c] = { color: 'b', type: backRank[c] }
    board[1][c] = { color: 'b', type: 'p' }
    board[6][c] = { color: 'w', type: 'p' }
    board[7][c] = { color: 'w', type: backRank[c] }
  }

  return {
    board,
    turn: 'w',
    castling: { wK: true, wQ: true, bK: true, bQ: true },
    enPassant: null,
    history: [],
    capturedByWhite: [],
    capturedByBlack: [],
    lastMove: null,
  }
}

function cloneBoard(board: (Piece | null)[][]): (Piece | null)[][] {
  return board.map(row => row.map(cell => (cell ? { ...cell } : null)))
}

function inBounds(r: number, c: number): boolean {
  return r >= 0 && r < 8 && c >= 0 && c < 8
}

export function isSquareAttacked(
  board: (Piece | null)[][],
  targetR: number,
  targetC: number,
  byColor: Color
): boolean {
  // Pawn attacks
  const pawnDir = byColor === 'w' ? 1 : -1
  for (const dc of [-1, 1]) {
    const r = targetR + pawnDir
    const c = targetC + dc
    if (inBounds(r, c)) {
      const p = board[r][c]
      if (p && p.color === byColor && p.type === 'p') return true
    }
  }

  // Knight attacks
  const knightMoves = [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1],
  ]
  for (const [dr, dc] of knightMoves) {
    const r = targetR + dr
    const c = targetC + dc
    if (inBounds(r, c)) {
      const p = board[r][c]
      if (p && p.color === byColor && p.type === 'n') return true
    }
  }

  // King attacks
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue
      const r = targetR + dr
      const c = targetC + dc
      if (inBounds(r, c)) {
        const p = board[r][c]
        if (p && p.color === byColor && p.type === 'k') return true
      }
    }
  }

  // Sliding orthogonal (rook / queen)
  const ortho = [[-1, 0], [1, 0], [0, -1], [0, 1]]
  for (const [dr, dc] of ortho) {
    let r = targetR + dr
    let c = targetC + dc
    while (inBounds(r, c)) {
      const p = board[r][c]
      if (p) {
        if (p.color === byColor && (p.type === 'r' || p.type === 'q')) return true
        break
      }
      r += dr
      c += dc
    }
  }

  // Sliding diagonal (bishop / queen)
  const diag = [[-1, -1], [-1, 1], [1, -1], [1, 1]]
  for (const [dr, dc] of diag) {
    let r = targetR + dr
    let c = targetC + dc
    while (inBounds(r, c)) {
      const p = board[r][c]
      if (p) {
        if (p.color === byColor && (p.type === 'b' || p.type === 'q')) return true
        break
      }
      r += dr
      c += dc
    }
  }

  return false
}

export function findKing(board: (Piece | null)[][], color: Color): [number, number] | null {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c]
      if (p && p.color === color && p.type === 'k') return [r, c]
    }
  }
  return null
}

export function isInCheck(board: (Piece | null)[][], color: Color): boolean {
  const king = findKing(board, color)
  if (!king) return false
  return isSquareAttacked(board, king[0], king[1], color === 'w' ? 'b' : 'w')
}

function getPseudoMoves(state: ChessState, r: number, c: number): Move[] {
  const piece = state.board[r][c]
  if (!piece || piece.color !== state.turn) return []
  const moves: Move[] = []
  const enemy: Color = piece.color === 'w' ? 'b' : 'w'

  if (piece.type === 'p') {
    const dir = piece.color === 'w' ? -1 : 1
    const startRow = piece.color === 'w' ? 6 : 1
    const promoRow = piece.color === 'w' ? 0 : 7

    // Forward 1
    if (inBounds(r + dir, c) && !state.board[r + dir][c]) {
      moves.push({
        from: [r, c],
        to: [r + dir, c],
        promotion: r + dir === promoRow ? 'q' : undefined,
      })
      // Forward 2
      if (r === startRow && !state.board[r + 2 * dir][c]) {
        moves.push({ from: [r, c], to: [r + 2 * dir, c] })
      }
    }

    // Diagonal captures + en passant
    for (const dc of [-1, 1]) {
      const nr = r + dir
      const nc = c + dc
      if (!inBounds(nr, nc)) continue
      const target = state.board[nr][nc]
      if (target && target.color === enemy) {
        moves.push({
          from: [r, c],
          to: [nr, nc],
          captured: target,
          promotion: nr === promoRow ? 'q' : undefined,
        })
      } else if (
        state.enPassant &&
        state.enPassant[0] === nr &&
        state.enPassant[1] === nc
      ) {
        moves.push({
          from: [r, c],
          to: [nr, nc],
          enPassant: true,
          captured: state.board[r][nc],
        })
      }
    }
  } else if (piece.type === 'n') {
    const deltas = [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1],
    ]
    for (const [dr, dc] of deltas) {
      const nr = r + dr
      const nc = c + dc
      if (!inBounds(nr, nc)) continue
      const target = state.board[nr][nc]
      if (!target || target.color === enemy) {
        moves.push({ from: [r, c], to: [nr, nc], captured: target })
      }
    }
  } else if (piece.type === 'b' || piece.type === 'r' || piece.type === 'q') {
    const dirs: [number, number][] = []
    if (piece.type === 'b' || piece.type === 'q') {
      dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1])
    }
    if (piece.type === 'r' || piece.type === 'q') {
      dirs.push([-1, 0], [1, 0], [0, -1], [0, 1])
    }
    for (const [dr, dc] of dirs) {
      let nr = r + dr
      let nc = c + dc
      while (inBounds(nr, nc)) {
        const target = state.board[nr][nc]
        if (!target) {
          moves.push({ from: [r, c], to: [nr, nc] })
        } else {
          if (target.color === enemy) {
            moves.push({ from: [r, c], to: [nr, nc], captured: target })
          }
          break
        }
        nr += dr
        nc += dc
      }
    }
  } else if (piece.type === 'k') {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue
        const nr = r + dr
        const nc = c + dc
        if (!inBounds(nr, nc)) continue
        const target = state.board[nr][nc]
        if (!target || target.color === enemy) {
          moves.push({ from: [r, c], to: [nr, nc], captured: target })
        }
      }
    }

    // Castling
    const homeRow = piece.color === 'w' ? 7 : 0
    if (r === homeRow && c === 4 && !isInCheck(state.board, piece.color)) {
      const canK = piece.color === 'w' ? state.castling.wK : state.castling.bK
      const canQ = piece.color === 'w' ? state.castling.wQ : state.castling.bQ

      if (
        canK &&
        !state.board[homeRow][5] &&
        !state.board[homeRow][6] &&
        state.board[homeRow][7]?.type === 'r' &&
        state.board[homeRow][7]?.color === piece.color &&
        !isSquareAttacked(state.board, homeRow, 5, enemy) &&
        !isSquareAttacked(state.board, homeRow, 6, enemy)
      ) {
        moves.push({ from: [r, c], to: [homeRow, 6], castling: 'K' })
      }

      if (
        canQ &&
        !state.board[homeRow][3] &&
        !state.board[homeRow][2] &&
        !state.board[homeRow][1] &&
        state.board[homeRow][0]?.type === 'r' &&
        state.board[homeRow][0]?.color === piece.color &&
        !isSquareAttacked(state.board, homeRow, 3, enemy) &&
        !isSquareAttacked(state.board, homeRow, 2, enemy)
      ) {
        moves.push({ from: [r, c], to: [homeRow, 2], castling: 'Q' })
      }
    }
  }

  return moves
}

function formatMove(piece: Piece, move: Move, boardAfter: (Piece | null)[][]): string {
  if (move.castling === 'K') return 'O-O'
  if (move.castling === 'Q') return 'O-O-O'
  const toSq = `${FILES[move.to[1]]}${8 - move.to[0]}`
  const isCapture = Boolean(move.captured)
  const prefix =
    piece.type === 'p'
      ? isCapture
        ? FILES[move.from[1]]
        : ''
      : piece.type.toUpperCase()
  const cap = isCapture ? 'x' : ''
  const promo = move.promotion ? `=${move.promotion.toUpperCase()}` : ''
  const enemy: Color = piece.color === 'w' ? 'b' : 'w'
  const check = isInCheck(boardAfter, enemy) ? '+' : ''
  return `${prefix}${cap}${toSq}${promo}${check}`
}

export function applyMove(state: ChessState, move: Move, recordNotation = true): ChessState {
  const board = cloneBoard(state.board)
  const [fr, fc] = move.from
  const [tr, tc] = move.to
  const piece = board[fr][fc]!
  const captured = move.enPassant ? board[fr][tc] : board[tr][tc]

  board[tr][tc] = move.promotion
    ? { color: piece.color, type: move.promotion }
    : piece
  board[fr][fc] = null

  if (move.enPassant) {
    board[fr][tc] = null
  }

  if (move.castling === 'K') {
    board[tr][5] = board[tr][7]
    board[tr][7] = null
  } else if (move.castling === 'Q') {
    board[tr][3] = board[tr][0]
    board[tr][0] = null
  }

  const castling = { ...state.castling }
  if (piece.type === 'k') {
    if (piece.color === 'w') {
      castling.wK = false
      castling.wQ = false
    } else {
      castling.bK = false
      castling.bQ = false
    }
  }
  if (piece.type === 'r') {
    if (fr === 7 && fc === 0) castling.wQ = false
    if (fr === 7 && fc === 7) castling.wK = false
    if (fr === 0 && fc === 0) castling.bQ = false
    if (fr === 0 && fc === 7) castling.bK = false
  }
  if (tr === 7 && tc === 0) castling.wQ = false
  if (tr === 7 && tc === 7) castling.wK = false
  if (tr === 0 && tc === 0) castling.bQ = false
  if (tr === 0 && tc === 7) castling.bK = false

  let enPassant: [number, number] | null = null
  if (piece.type === 'p' && Math.abs(tr - fr) === 2) {
    enPassant = [(fr + tr) / 2, fc]
  }

  const capturedByWhite = [...state.capturedByWhite]
  const capturedByBlack = [...state.capturedByBlack]
  if (captured) {
    if (piece.color === 'w') capturedByWhite.push(captured)
    else capturedByBlack.push(captured)
  }

  const notation = recordNotation ? formatMove(piece, { ...move, captured }, board) : ''

  return {
    board,
    turn: state.turn === 'w' ? 'b' : 'w',
    castling,
    enPassant,
    history: recordNotation ? [...state.history, notation] : state.history,
    capturedByWhite,
    capturedByBlack,
    lastMove: { from: [fr, fc], to: [tr, tc] },
  }
}

export function getLegalMovesForSquare(state: ChessState, r: number, c: number): Move[] {
  const pseudo = getPseudoMoves(state, r, c)
  return pseudo.filter(m => {
    const next = applyMove(state, m, false)
    return !isInCheck(next.board, state.turn)
  })
}

export function getAllLegalMoves(state: ChessState): Move[] {
  const moves: Move[] = []
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = state.board[r][c]
      if (p && p.color === state.turn) {
        moves.push(...getLegalMovesForSquare(state, r, c))
      }
    }
  }
  return moves
}

export type GameResult =
  | { status: 'playing'; inCheck: boolean }
  | { status: 'checkmate'; winner: Color }
  | { status: 'stalemate' }

export function evaluateGameStatus(state: ChessState): GameResult {
  const legal = getAllLegalMoves(state)
  const inCheck = isInCheck(state.board, state.turn)
  if (legal.length === 0) {
    if (inCheck) {
      return { status: 'checkmate', winner: state.turn === 'w' ? 'b' : 'w' }
    }
    return { status: 'stalemate' }
  }
  return { status: 'playing', inCheck }
}

function evaluateBoard(board: (Piece | null)[][]): number {
  let score = 0
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c]
      if (!p) continue
      const centerBonus =
        (r === 3 || r === 4) && (c === 3 || c === 4)
          ? 24
          : r >= 2 && r <= 5 && c >= 2 && c <= 5
            ? 10
            : 0
      const pawnAdvance =
        p.type === 'p' ? (p.color === 'w' ? (6 - r) * 8 : (r - 1) * 8) : 0
      const total = PIECE_VALUES[p.type] + centerBonus + pawnAdvance
      score += p.color === 'w' ? total : -total
    }
  }
  return score
}

function minimax(
  state: ChessState,
  depth: number,
  alpha: number,
  beta: number,
  maximizingWhite: boolean
): number {
  if (depth === 0) return evaluateBoard(state.board)

  const moves = getAllLegalMoves(state)
  if (moves.length === 0) {
    if (isInCheck(state.board, state.turn)) {
      return maximizingWhite ? -99999 - depth : 99999 + depth
    }
    return 0
  }

  // Order captures first for better alpha-beta pruning
  moves.sort((a, b) => (b.captured ? 1 : 0) - (a.captured ? 1 : 0))

  if (maximizingWhite) {
    let maxEval = -Infinity
    for (const m of moves) {
      const ev = minimax(applyMove(state, m, false), depth - 1, alpha, beta, false)
      if (ev > maxEval) maxEval = ev
      if (ev > alpha) alpha = ev
      if (beta <= alpha) break
    }
    return maxEval
  } else {
    let minEval = Infinity
    for (const m of moves) {
      const ev = minimax(applyMove(state, m, false), depth - 1, alpha, beta, true)
      if (ev < minEval) minEval = ev
      if (ev < beta) beta = ev
      if (beta <= alpha) break
    }
    return minEval
  }
}

export function chooseBestMove(state: ChessState, depth = 2): Move | null {
  const moves = getAllLegalMoves(state)
  if (moves.length === 0) return null

  const maximizingWhite = state.turn === 'w'
  let bestMove = moves[0]
  let bestScore = maximizingWhite ? -Infinity : Infinity

  // Slight shuffle among equal moves for varied play
  const shuffled = [...moves].sort(() => Math.random() - 0.5)
  shuffled.sort((a, b) => (b.captured ? 1 : 0) - (a.captured ? 1 : 0))

  for (const m of shuffled) {
    const score = minimax(
      applyMove(state, m, false),
      depth - 1,
      -Infinity,
      Infinity,
      !maximizingWhite
    )
    if (maximizingWhite ? score > bestScore : score < bestScore) {
      bestScore = score
      bestMove = m
    }
  }
  return bestMove
}

export function getMaterialScore(capturedByWhite: Piece[], capturedByBlack: Piece[]) {
  const sum = (list: Piece[]) =>
    list.reduce((acc, p) => acc + Math.round(PIECE_VALUES[p.type] / 100), 0)
  const w = sum(capturedByWhite)
  const b = sum(capturedByBlack)
  return { whiteAdv: w - b }
}
