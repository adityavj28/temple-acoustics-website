'use client'

import { useEffect } from 'react'
import Hero from '@/components/Hero'
import Introduction from '@/components/Introduction'
import ScienceSection from '@/components/ScienceSection'
import ArchitecturalElements from '@/components/ArchitecturalElements'
import CaseStudies from '@/components/CaseStudies'
import AdditionalTemples from '@/components/AdditionalTemples'
import ModernScience from '@/components/ModernScience'
import Footer from '@/components/Footer'
import Chatbot from '@/components/Chatbot'

export default function Home() {
  useEffect(() => {
    // Add smooth scroll behavior
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  return (
    <main className="min-h-screen">
      <Hero />
      <Introduction />
      <ScienceSection />
      <ArchitecturalElements />
      <CaseStudies />
      <AdditionalTemples />
      <ModernScience />
      <Footer />
      <Chatbot />
    </main>
  )
}
