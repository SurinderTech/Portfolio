'use client'
import Link from 'next/link'
import Navbar from './Navbar'
import Footer from './Footer'
import Chatbot from './Chatbot'

interface WorldPageShellProps {
  label: string
  title: string
  highlight: string
  description: string
  backHref?: string
  backLabel?: string
  children: React.ReactNode
}

export default function WorldPageShell({
  label,
  title,
  highlight,
  description,
  backHref = '/',
  backLabel = 'Back to Home',
  children,
}: WorldPageShellProps) {
  return (
    <main className="min-h-screen bg-bg text-text overflow-x-hidden flex flex-col">
      <Navbar />

      <div className="flex-1 pt-28 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 text-xs font-mono text-muted hover:text-accent transition-colors mb-6"
            >
              ← {backLabel}
            </Link>
            <p className="section-label mb-3">{label}</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-4">
              {title}{' '}
              <span className="italic gradient-text">{highlight}</span>
            </h1>
            <p className="text-muted max-w-2xl text-sm sm:text-base leading-relaxed">
              {description}
            </p>
          </div>

          {children}
        </div>
      </div>

      <Footer />
      <Chatbot />
    </main>
  )
}
