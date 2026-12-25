'use client'
import { BookItem } from '@/app/data/world'

export function BookCoverArt({ book }: { book: BookItem }) {
  return (
    <div
      className={`relative w-full aspect-[3/4] max-w-[210px] rounded-r-xl rounded-l-sm border border-white/15 bg-gradient-to-br ${book.gradient} p-5 flex flex-col justify-between shadow-[10px_14px_30px_rgba(0,0,0,0.75)] overflow-hidden select-none`}
      style={{
        borderLeft: `6px solid ${book.accent}`,
      }}
    >
      {/* Subtle spine sheen */}
      <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/40 to-transparent pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-white/60 uppercase tracking-widest">
        <span>{book.category.split('&')[0]}</span>
        <span style={{ color: book.accent }}>★ {book.rating.split(' ')[0]}</span>
      </div>

      {/* Book-specific iconic visual emblem */}
      <div className="relative z-10 my-auto py-3 flex flex-col items-center text-center">
        {book.id === 'atomic-habits' && (
          <svg viewBox="0 0 120 80" className="w-24 h-16 mb-2">
            <ellipse cx="60" cy="40" rx="44" ry="16" fill="none" stroke={book.accent} strokeWidth="1.5" transform="rotate(25 60 40)" opacity="0.8" />
            <ellipse cx="60" cy="40" rx="44" ry="16" fill="none" stroke="#ffffff" strokeWidth="1.2" transform="rotate(-25 60 40)" opacity="0.45" />
            <circle cx="60" cy="40" r="6" fill={book.accent} />
            <text x="60" y="74" textAnchor="middle" fill="#f59e0b" fontSize="9" fontFamily="monospace">1.01³⁶⁵ = 37.78×</text>
          </svg>
        )}

        {book.id === 'the-5am-club' && (
          <svg viewBox="0 0 120 80" className="w-24 h-16 mb-2">
            <path d="M16 58 A44 44 0 0 1 104 58" fill="none" stroke="#ffffff22" strokeWidth="4" />
            <path d="M16 58 A44 44 0 0 1 104 58" fill="none" stroke={book.accent} strokeWidth="4" strokeDasharray="138" strokeDashoffset="32" strokeLinecap="round" />
            <circle cx="60" cy="58" r="10" fill={book.accent} opacity="0.9" />
            <text x="60" y="28" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="monospace">05:00</text>
            <text x="60" y="75" textAnchor="middle" fill="#ec4899" fontSize="8.5" fontFamily="monospace">20 / 20 / 20</text>
          </svg>
        )}

        {book.id === 'subtle-art' && (
          <div className="mb-2 px-3 py-2 rounded-lg border border-orange-500/40 bg-orange-500/10">
            <p className="font-mono text-[10px] tracking-widest text-orange-400">SIGNAL &gt; NOISE</p>
            <p className="font-display text-lg font-black text-white mt-0.5">ZERO F*CKS</p>
            <p className="font-mono text-[9px] text-white/60">FOR TRIVIAL THINGS</p>
          </div>
        )}

        {book.id === 'psychology-of-money' && (
          <svg viewBox="0 0 120 80" className="w-24 h-16 mb-2">
            <path d="M12 64 Q58 60 106 16" fill="none" stroke={book.accent} strokeWidth="3" strokeLinecap="round" />
            <path d="M12 64 L106 46" fill="none" stroke="#ffffff33" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="106" cy="16" r="4" fill={book.accent} />
            <text x="60" y="76" textAnchor="middle" fill="#10b981" fontSize="8.5" fontFamily="monospace">TIME × COMPOUNDING</text>
          </svg>
        )}

        {book.id === 'zero-to-one' && (
          <svg viewBox="0 0 120 80" className="w-24 h-16 mb-2">
            <line x1="22" y1="62" x2="22" y2="14" stroke={book.accent} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="22" y1="62" x2="102" y2="62" stroke="#ffffff33" strokeWidth="2" strokeLinecap="round" />
            <circle cx="22" cy="18" r="5" fill={book.accent} />
            <text x="62" y="40" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="bold" fontFamily="monospace">0 → 1</text>
            <text x="62" y="75" textAnchor="middle" fill="#0ea5e9" fontSize="8.5" fontFamily="monospace">VERTICAL BREAKTHROUGH</text>
          </svg>
        )}

        <h3 className="font-display text-lg font-black text-white leading-tight mt-1">
          {book.title}
        </h3>
        <p className="text-[11px] text-white/65 mt-1">{book.subtitle}</p>
      </div>

      <div className="relative z-10 pt-2 border-t border-white/10 text-[11px] font-mono text-white/80">
        {book.author}
      </div>
    </div>
  )
}

export function BookInteractiveDiagram({ book }: { book: BookItem }) {
  if (book.id === 'atomic-habits') {
    return (
      <div className="rounded-2xl bg-bg border border-border p-6 space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <p className="font-mono text-xs text-amber-400 uppercase tracking-widest">
            Visual Model · 1% Daily Compounding
          </p>
          <span className="text-xs font-mono text-muted">1.01³⁶⁵ = 37.78 vs 0.99³⁶⁵ = 0.03</span>
        </div>

        <svg viewBox="0 0 420 150" className="w-full h-36">
          <line x1="30" y1="125" x2="395" y2="125" stroke="#2a2a2a" strokeWidth="1.5" />
          <line x1="30" y1="20" x2="30" y2="125" stroke="#2a2a2a" strokeWidth="1.5" />
          {/* 1% worse */}
          <path d="M30 92 Q180 112 385 122" fill="none" stroke="#666" strokeWidth="2" strokeDasharray="5 4" />
          {/* 1% better */}
          <path d="M30 92 Q240 90 385 20" fill="none" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="385" cy="20" r="5" fill="#f59e0b" />
          <text x="310" y="20" fill="#f59e0b" fontSize="11" fontFamily="monospace">37.78× better</text>
          <text x="295" y="114" fill="#888" fontSize="10" fontFamily="monospace">0.03× (1% worse)</text>
          <text x="34" y="140" fill="#666" fontSize="10" fontFamily="monospace">Day 1</text>
          <text x="345" y="140" fill="#666" fontSize="10" fontFamily="monospace">Day 365</text>
        </svg>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
          {['1. Cue', '2. Craving', '3. Response', '4. Reward'].map(step => (
            <div key={step} className="px-3 py-2.5 rounded-xl bg-surface border border-amber-500/30 text-xs font-mono text-amber-300">
              {step}
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (book.id === 'the-5am-club') {
    return (
      <div className="rounded-2xl bg-bg border border-border p-6 space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <p className="font-mono text-xs text-pink-400 uppercase tracking-widest">
            Visual Model · The 20 / 20 / 20 Victory Hour
          </p>
          <span className="text-xs font-mono text-muted">5:00 AM → 6:00 AM</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { time: '5:00 – 5:20', title: 'MOVE', detail: 'Exercise & Sweat', color: '#ec4899' },
            { time: '5:20 – 5:40', title: 'REFLECT', detail: 'Journal & Plan', color: '#a855f7' },
            { time: '5:40 – 6:00', title: 'GROW', detail: 'Read & Learn', color: '#e63946' },
          ].map(block => (
            <div
              key={block.title}
              className="p-4 rounded-xl bg-surface border border-border text-center"
              style={{ borderTop: `3px solid ${block.color}` }}
            >
              <p className="text-[11px] font-mono text-muted">{block.time}</p>
              <p className="font-display text-xl font-black mt-1" style={{ color: block.color }}>
                {block.title}
              </p>
              <p className="text-xs text-muted mt-1">{block.detail}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
          {['Mindset', 'Heartset', 'Healthset', 'Soulset'].map(empire => (
            <div key={empire} className="px-3 py-2 rounded-lg bg-surface border border-pink-500/20 text-xs font-mono text-pink-300">
              {empire}
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (book.id === 'subtle-art') {
    return (
      <div className="rounded-2xl bg-bg border border-border p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <p className="font-mono text-xs text-orange-400 uppercase tracking-widest">
            Visual Model · Finite Attention Budget
          </p>
          <span className="text-xs font-mono text-muted">Choose what actually deserves energy</span>
        </div>

        <div className="space-y-3">
          {[
            { label: 'Deep Craft, Shipping & Health', pct: 85, color: '#f97316' },
            { label: 'Meaningful Relationships & Growth', pct: 70, color: '#fb923c' },
            { label: 'External Opinions & Vanity Noise', pct: 8, color: '#444' },
          ].map(bar => (
            <div key={bar.label} className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-text">{bar.label}</span>
                <span className="text-muted">{bar.pct}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-surface overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${bar.pct}%`, backgroundColor: bar.color }} />
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 rounded-xl bg-surface border border-orange-500/25 text-xs font-mono text-orange-300 text-center">
          Action → Inspiration → Motivation (The &ldquo;Do Something&rdquo; Loop)
        </div>
      </div>
    )
  }

  if (book.id === 'psychology-of-money') {
    return (
      <div className="rounded-2xl bg-bg border border-border p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <p className="font-mono text-xs text-emerald-400 uppercase tracking-widest">
            Visual Model · Compounding + Room for Error
          </p>
          <span className="text-xs font-mono text-muted">Time is the multiplier</span>
        </div>

        <svg viewBox="0 0 420 140" className="w-full h-32">
          <line x1="28" y1="115" x2="395" y2="115" stroke="#2a2a2a" strokeWidth="1.5" />
          <path d="M28 112 L385 75" fill="none" stroke="#555" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M28 112 Q250 105 385 18" fill="none" stroke="#10b981" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="385" cy="18" r="5" fill="#10b981" />
          <text x="245" y="25" fill="#10b981" fontSize="11" fontFamily="monospace">Exponential Patience</text>
          <text x="260" y="72" fill="#888" fontSize="10" fontFamily="monospace">Linear Effort</text>
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center">
          {[
            'Enough > More',
            'Wealth = Unspent Options',
            'Survive Tail Risks',
          ].map(item => (
            <div key={item} className="px-3 py-2.5 rounded-xl bg-surface border border-emerald-500/25 text-xs font-mono text-emerald-300">
              {item}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-2xl bg-bg border border-border p-6 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <p className="font-mono text-xs text-sky-400 uppercase tracking-widest">
          Visual Model · 0 → 1 Vertical vs 1 → n Horizontal
        </p>
        <span className="text-xs font-mono text-muted">Create new value, don&apos;t copy</span>
      </div>

      <svg viewBox="0 0 420 140" className="w-full h-32">
        <line x1="60" y1="115" x2="380" y2="115" stroke="#555" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="60" y1="115" x2="60" y2="20" stroke="#0ea5e9" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="60" cy="20" r="6" fill="#0ea5e9" />
        <circle cx="380" cy="115" r="5" fill="#666" />
        <text x="76" y="28" fill="#0ea5e9" fontSize="12" fontFamily="monospace">0 → 1 (Technology / New Creation)</text>
        <text x="200" y="102" fill="#888" fontSize="11" fontFamily="monospace">1 → n (Copying Existing)</text>
      </svg>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center">
        {[
          '10× Better Tech',
          'Contrarian Secret',
          'Build + Distribution',
        ].map(item => (
          <div key={item} className="px-3 py-2.5 rounded-xl bg-surface border border-sky-500/25 text-xs font-mono text-sky-300">
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
