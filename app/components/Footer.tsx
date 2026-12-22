'use client'
import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border/30 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block font-display font-black text-3xl mb-4">
              <span className="text-accent">S</span>
              <span className="text-text">K</span>
            </Link>
            <p className="text-muted text-sm leading-relaxed mb-6 max-w-xs">
              Surinder Kumar — AI & Automation builder, Chess player, reader, and creator. Welcome to my digital world.
            </p>
            <div className="flex gap-3">
              <a
                href="https://wa.me/919797486509"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-xs text-muted hover:text-green-400 hover:border-green-400 transition-all"
                title="WhatsApp"
              >
                W
              </a>
              <a
                href="mailto:surinderkumar3182@gmail.com"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-xs text-muted hover:text-accent hover:border-accent transition-all"
                title="Email"
              >
                @
              </a>
              <a
                href="https://www.linkedin.com/in/surinder-kumar-948343321"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-xs text-muted hover:text-blue-400 hover:border-blue-400 transition-all"
                title="LinkedIn"
              >
                in
              </a>
              <a
                href="https://github.com/SurinderTech"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-xs text-muted hover:text-text hover:border-text transition-all"
                title="GitHub"
              >
                G
              </a>
            </div>
          </div>

          {/* My World */}
          <div>
            <h4 className="font-mono text-xs font-bold tracking-widest text-muted uppercase mb-4">My World</h4>
            <ul className="space-y-2">
              {[
                { label: 'Play Chess Live', href: '/games/chess' },
                { label: 'Games I Play', href: '/games' },
                { label: 'Music & Coding Loop', href: '/music' },
                { label: 'Books I Read', href: '/books' },
                { label: 'Blogs I Write', href: '/blogs' },
                { label: 'Full HD Gallery', href: '/gallery' },
                { label: 'Hobbies & Coding', href: '/hobbies' },
              ].map(s => (
                <li key={s.href}>
                  <Link href={s.href} className="text-sm text-muted hover:text-text transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-xs font-bold tracking-widest text-muted uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/#services' },
                { label: 'Live Projects', href: '/#projects' },
                { label: 'Contact', href: '/#contact' },
              ].map(l => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-muted hover:text-text transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://wa.me/919797486509"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-green-400 hover:text-green-300 transition-colors"
                >
                  📱 WhatsApp Me
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {year} Surinder Kumar. All rights reserved.
          </p>
          <p className="text-xs text-muted flex items-center gap-2">
            Built with
            <span className="text-accent">▲</span> Next.js +
            <span className="text-blue-400">⚡</span> FastAPI +
            <span className="text-pink-400">✨</span> Framer Motion
          </p>
          <p className="text-xs text-muted">
            <span className="text-green-400">●</span> Available for new projects
          </p>
        </div>
      </div>
    </footer>
  )
}
