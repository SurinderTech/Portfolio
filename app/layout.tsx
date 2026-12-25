import type { Metadata } from 'next'
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { AmbientAudioProvider } from './components/AudioContext'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'SURINDER // TECH — AI Engineer & Full-Stack Architect',
  description:
    'I architect autonomous AI agents, document intelligence engines, and interactive digital ecosystems — GrowthOS, VedaAI, Operator AI, and InterviewAI.',
  keywords:
    'Surinder Kumar, AI Engineer, Full-Stack Architect, LangGraph, FastAPI, Next.js, GrowthOS, VedaAI, Operator AI, InterviewAI',
  openGraph: {
    title: 'SURINDER // TECH — Systems That Think. Products That Ship.',
    description:
      'Autonomous AI agents, document intelligence engines, and full-stack platforms.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#06090F] text-[#E2E8F0] font-body antialiased selection:bg-[#00E5FF]/30 selection:text-[#00E5FF]">
        <AmbientAudioProvider>{children}</AmbientAudioProvider>
      </body>
    </html>
  )
}
