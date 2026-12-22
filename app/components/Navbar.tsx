'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/#projects' },
  { label: 'My World', href: '/#world' },
  { label: 'Chess', href: '/games/chess' },
  { label: 'Music', href: '/music' },
  { label: 'Books', href: '/books' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Gallery', href: '/gallery' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    if (href.startsWith('/#')) return false
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-display font-black text-xl tracking-tight">
          <span className="text-accent">S</span>
          <span className="text-text">K</span>
        </Link>

        {/* Nav Pills */}
        <nav
          className={`hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full transition-all duration-300 ${
            scrolled
              ? 'bg-surface/95 backdrop-blur-xl border border-border'
              : 'bg-surface/70 backdrop-blur-md border border-border/50'
          }`}
        >
          {navLinks.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative px-3 xl:px-4 py-2 rounded-full text-xs xl:text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  active ? 'text-bg bg-text' : 'text-muted hover:text-text'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* CTA */}
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="hidden lg:block">
          <Link
            href="/#contact"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-text text-bg text-sm font-semibold hover:bg-accent hover:text-white transition-all duration-200"
          >
            Book a Call
          </Link>
        </motion.div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Toggle navigation menu"
          className="lg:hidden w-10 h-10 rounded-full bg-surface/90 border border-border flex items-center justify-center text-text"
        >
          {mobileOpen ? (
            <span className="text-base">✕</span>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="lg:hidden mx-6 mt-3 p-4 rounded-2xl bg-surface/95 backdrop-blur-xl border border-border shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'bg-accent text-white'
                      : 'bg-bg/70 text-muted hover:text-text border border-border/50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/hobbies"
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive('/hobbies')
                    ? 'bg-accent text-white'
                    : 'bg-bg/70 text-muted hover:text-text border border-border/50'
                }`}
              >
                Hobbies
              </Link>
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-text text-bg text-center"
              >
                Book a Call
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
