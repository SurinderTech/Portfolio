'use client'
import { BookItem } from '@/app/data/world'

export function BookCoverArt({ book }: { book: BookItem }) {
  return (
    <div
      className="relative w-full aspect-[3/4] max-w-[210px] rounded-r-xl rounded-l-sm border border-[rgba(56,189,248,0.25)] bg-[#080E1A] overflow-hidden shadow-[10px_14px_30px_rgba(0,0,0,0.75)] select-none"
      style={{
        borderLeft: `5px solid ${book.accent}`,
      }}
    >
      <img
        src={book.coverImage}
        alt={`${book.title} by ${book.author}`}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-[#06090F]/95 via-[#06090F]/70 to-transparent">
        <p className="font-mono text-[10px] text-[#00E5FF] truncate">
          {book.author}
        </p>
      </div>
    </div>
  )
}

export function BookInteractiveDiagram({ book }: { book: BookItem }) {
  if (book.id === 'atomic-habits') {
    return (
      <div className="rounded-2xl bg-[#06090F]/85 border border-[rgba(56,189,248,0.2)] p-6 space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <p className="font-mono text-xs text-amber-400 uppercase tracking-widest">
            Visual Model · 1% Daily Compounding
          </p>
          <span className="text-xs font-mono text-[#94A3B8]">
            1.01³⁶⁵ = 37.78 vs 0.99³⁶⁵ = 0.03
          </span>
        </div>

        <svg viewBox="0 0 420 150" className="w-full h-36">
          <line x1="30" y1="125" x2="395" y2="125" stroke="#1e293b" strokeWidth="1.5" />
          <line x1="30" y1="20" x2="30" y2="125" stroke="#1e293b" strokeWidth="1.5" />
          <path d="M30 92 Q180 112 385 122" fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M30 92 Q240 90 385 20" fill="none" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="385" cy="20" r="5" fill="#f59e0b" />
          <text x="310" y="20" fill="#f59e0b" fontSize="11" fontFamily="monospace">37.78× better</text>
          <text x="295" y="114" fill="#94a3b8" fontSize="10" fontFamily="monospace">0.03× (1% worse)</text>
          <text x="34" y="140" fill="#64748b" fontSize="10" fontFamily="monospace">Day 1</text>
          <text x="345" y="140" fill="#64748b" fontSize="10" fontFamily="monospace">Day 365</text>
        </svg>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
          {['1. Cue', '2. Craving', '3. Response', '4. Reward'].map(step => (
            <div key={step} className="px-3 py-2.5 rounded-xl bg-[#0E1624] border border-amber-500/30 text-xs font-mono text-amber-300">
              {step}
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (book.id === 'the-5am-club') {
    return (
      <div className="rounded-2xl bg-[#06090F]/85 border border-[rgba(56,189,248,0.2)] p-6 space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <p className="font-mono text-xs text-[#3B82F6] uppercase tracking-widest">
            Visual Model · The 20 / 20 / 20 Victory Hour
          </p>
          <span className="text-xs font-mono text-[#94A3B8]">5:00 AM → 6:00 AM</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { time: '5:00 – 5:20', title: 'MOVE', detail: 'Exercise & Sweat', color: '#00E5FF' },
            { time: '5:20 – 5:40', title: 'REFLECT', detail: 'Journal & Plan', color: '#3B82F6' },
            { time: '5:40 – 6:00', title: 'GROW', detail: 'Read & Study', color: '#10B981' },
          ].map(block => (
            <div
              key={block.title}
              className="p-4 rounded-xl bg-[#0E1624] border border-[rgba(56,189,248,0.2)] text-center"
              style={{ borderTop: `3px solid ${block.color}` }}
            >
              <p className="text-[11px] font-mono text-[#94A3B8]">{block.time}</p>
              <p className="font-display text-xl font-bold mt-1" style={{ color: block.color }}>
                {block.title}
              </p>
              <p className="text-xs text-[#94A3B8] mt-1">{block.detail}</p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (book.id === 'do-epic-shit') {
    return (
      <div className="rounded-2xl bg-[#06090F]/85 border border-[rgba(56,189,248,0.2)] p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <p className="font-mono text-xs text-yellow-400 uppercase tracking-widest">
            Visual Model · Bias Toward Execution
          </p>
          <span className="text-xs font-mono text-[#94A3B8]">Ship → Feedback → Compound</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          {[
            { step: '01. START', val: 'Kill Overthinking' },
            { step: '02. SHIP', val: 'Launch Imperfect v1' },
            { step: '03. ITERATE', val: 'Learn Faster Than Peers' },
          ].map(item => (
            <div key={item.step} className="p-4 rounded-xl bg-[#0E1624] border border-yellow-400/30">
              <p className="font-mono text-[10px] text-yellow-400">{item.step}</p>
              <p className="font-display text-sm font-bold text-[#E2E8F0] mt-1">{item.val}</p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (book.id === 'subtle-art') {
    return (
      <div className="rounded-2xl bg-[#06090F]/85 border border-[rgba(56,189,248,0.2)] p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <p className="font-mono text-xs text-orange-400 uppercase tracking-widest">
            Visual Model · Finite Attention Budget
          </p>
          <span className="text-xs font-mono text-[#94A3B8]">Signal vs Noise</span>
        </div>

        <div className="space-y-3">
          {[
            { label: 'Deep Craft, Shipping & Health', pct: 86, color: '#f97316' },
            { label: 'Meaningful Relationships & Growth', pct: 72, color: '#fb923c' },
            { label: 'Vanity Metrics & Distraction', pct: 8, color: '#475569' },
          ].map(bar => (
            <div key={bar.label} className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#E2E8F0]">{bar.label}</span>
                <span className="text-[#94A3B8]">{bar.pct}%</span>
              </div>
              <div className="h-2 rounded-full bg-[#0E1624] overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${bar.pct}%`, backgroundColor: bar.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (book.id === 'psychology-of-money') {
    return (
      <div className="rounded-2xl bg-[#06090F]/85 border border-[rgba(56,189,248,0.2)] p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <p className="font-mono text-xs text-[#10B981] uppercase tracking-widest">
            Visual Model · Compounding + Room for Error
          </p>
          <span className="text-xs font-mono text-[#94A3B8]">Time is the multiplier</span>
        </div>

        <svg viewBox="0 0 420 140" className="w-full h-32">
          <line x1="28" y1="115" x2="395" y2="115" stroke="#1e293b" strokeWidth="1.5" />
          <path d="M28 112 L385 75" fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M28 112 Q250 105 385 18" fill="none" stroke="#10b981" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="385" cy="18" r="5" fill="#10b981" />
          <text x="245" y="25" fill="#10b981" fontSize="11" fontFamily="monospace">Exponential Patience</text>
          <text x="260" y="72" fill="#94a3b8" fontSize="10" fontFamily="monospace">Linear Effort</text>
        </svg>
      </div>
    )
  }

  return (
    <div className="rounded-2xl bg-[#06090F]/85 border border-[rgba(56,189,248,0.2)] p-6 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <p className="font-mono text-xs text-[#00E5FF] uppercase tracking-widest">
          Visual Model · 0 → 1 Vertical vs 1 → n Horizontal
        </p>
        <span className="text-xs font-mono text-[#94A3B8]">Create new value, don&apos;t copy</span>
      </div>

      <svg viewBox="0 0 420 140" className="w-full h-32">
        <line x1="60" y1="115" x2="380" y2="115" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="60" y1="115" x2="60" y2="20" stroke="#00E5FF" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="60" cy="20" r="6" fill="#00E5FF" />
        <circle cx="380" cy="115" r="5" fill="#64748b" />
        <text x="76" y="28" fill="#00E5FF" fontSize="12" fontFamily="monospace">0 → 1 (Technology / New Creation)</text>
        <text x="200" y="102" fill="#94a3b8" fontSize="11" fontFamily="monospace">1 → n (Copying Existing)</text>
      </svg>
    </div>
  )
}
