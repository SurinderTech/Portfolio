'use client'
import React from 'react'

export function WhatsAppLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.78 14.08c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.01.9 2.16.07.15.12.32.02.51-.1.19-.14.31-.29.48-.14.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  )
}

export function EmailLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

export function LinkedInLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

export function GitHubLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  )
}

export interface SocialChannel {
  id: 'whatsapp' | 'email' | 'linkedin' | 'github'
  name: string
  handle: string
  href: string
  color: string
  bgTint: string
  borderTint: string
  Logo: ({ className }: { className?: string }) => React.JSX.Element
}

export const socialChannels: SocialChannel[] = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: '+91 97974 86509',
    href: 'https://wa.me/919797486509',
    color: '#25D366',
    bgTint: 'rgba(37, 211, 102, 0.10)',
    borderTint: 'rgba(37, 211, 102, 0.35)',
    Logo: WhatsAppLogo,
  },
  {
    id: 'email',
    name: 'Email',
    handle: 'surinderkumar3182@gmail.com',
    href: 'mailto:surinderkumar3182@gmail.com',
    color: '#e63946',
    bgTint: 'rgba(230, 57, 70, 0.10)',
    borderTint: 'rgba(230, 57, 70, 0.35)',
    Logo: EmailLogo,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Surinder Kumar',
    href: 'https://www.linkedin.com/in/surinder-kumar-948343321',
    color: '#0A66C2',
    bgTint: 'rgba(10, 102, 194, 0.14)',
    borderTint: 'rgba(10, 102, 194, 0.40)',
    Logo: LinkedInLogo,
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@SurinderTech',
    href: 'https://github.com/SurinderTech',
    color: '#f0f0f0',
    bgTint: 'rgba(255, 255, 255, 0.06)',
    borderTint: 'rgba(255, 255, 255, 0.22)',
    Logo: GitHubLogo,
  },
]

export function SocialLinks({
  variant = 'pills',
  showHandle = false,
}: {
  variant?: 'pills' | 'cards'
  showHandle?: boolean
}) {
  if (variant === 'cards') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {socialChannels.map(({ id, name, handle, href, color, bgTint, borderTint, Logo }) => (
          <a
            key={id}
            href={href}
            target={id === 'email' ? undefined : '_blank'}
            rel={id === 'email' ? undefined : 'noopener noreferrer'}
            className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-surface border border-border hover:border-accent/50 transition-all"
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
              style={{ backgroundColor: bgTint, border: `1px solid ${borderTint}`, color }}
            >
              <Logo className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-text group-hover:text-accent transition-colors">
                {name}
              </p>
              <p className="text-xs text-muted truncate">{handle}</p>
            </div>
          </a>
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-wrap gap-2.5">
      {socialChannels.map(({ id, name, handle, href, color, bgTint, borderTint, Logo }) => (
        <a
          key={id}
          href={href}
          target={id === 'email' ? undefined : '_blank'}
          rel={id === 'email' ? undefined : 'noopener noreferrer'}
          title={`${name} — ${handle}`}
          className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface border border-border hover:border-accent/60 transition-all"
        >
          <span
            className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
            style={{ backgroundColor: bgTint, border: `1px solid ${borderTint}`, color }}
          >
            <Logo className="w-3.5 h-3.5" />
          </span>
          <span className="text-xs font-semibold text-text group-hover:text-accent transition-colors">
            {showHandle ? `${name} · ${handle}` : name}
          </span>
        </a>
      ))}
    </div>
  )
}
