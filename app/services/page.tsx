'use client'
import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence } from 'framer-motion'
import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import Services from '@/app/components/sections/Services'
import OrderModal from '@/app/components/OrderModal'
import Chatbot from '@/app/components/Chatbot'

export default function ServicesPage() {
  const [orderOpen, setOrderOpen] = useState(false)
  const [defaultService, setDefaultService] = useState<string | undefined>()

  const openOrder = (service?: string) => {
    setDefaultService(service)
    setOrderOpen(true)
  }

  return (
    <main className="min-h-screen bg-bg text-text overflow-x-hidden flex flex-col">
      <Navbar />

      <div className="flex-1 pt-24">
        <div className="max-w-7xl mx-auto px-6 pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted hover:text-accent transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
        <Services onOrder={openOrder} />
      </div>

      <Footer />

      <AnimatePresence>
        {orderOpen && (
          <OrderModal
            onClose={() => setOrderOpen(false)}
            defaultService={defaultService}
          />
        )}
      </AnimatePresence>

      <Chatbot />
    </main>
  )
}
