'use client'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import Projects, { TechFilterKey } from './components/sections/Projects'
import TechArsenal from './components/sections/TechArsenal'
import Chronicles from './components/sections/Chronicles'
import PersonalWorld from './components/sections/PersonalWorld'
import FieldLogs from './components/sections/FieldLogs'
import Origin from './components/sections/Origin'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import { AudioZone, useAmbientAudio } from './components/AudioContext'

const ZONE_IDS: { id: string; zone: AudioZone }[] = [
  { id: 'home', zone: 'hero' },
  { id: 'work', zone: 'work' },
  { id: 'arsenal', zone: 'work' },
  { id: 'arena', zone: 'arena' },
  { id: 'field-logs', zone: 'logs' },
]

export default function Home() {
  const [activeTech, setActiveTech] = useState<TechFilterKey>(null)
  const { setZone } = useAmbientAudio()

  // Zone Crossfading via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = ZONE_IDS.find(z => z.id === entry.target.id)
            if (match) setZone(match.zone)
          }
        }
      },
      { threshold: 0.3 }
    )

    for (const item of ZONE_IDS) {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [setZone])

  return (
    <main className="min-h-screen bg-[#06090F] text-[#E2E8F0] overflow-x-hidden">
      <Navbar />
      <Hero />
      <Projects
        activeTech={activeTech}
        onClearFilter={() => setActiveTech(null)}
      />
      <TechArsenal activeTech={activeTech} onSelectTech={setActiveTech} />
      <Chronicles />
      <PersonalWorld />
      <FieldLogs />
      <Origin />
      <Footer />
      <Chatbot />
    </main>
  )
}
