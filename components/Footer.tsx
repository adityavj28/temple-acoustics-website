'use client'

import { motion } from 'framer-motion'
import { FiArrowUp } from 'react-icons/fi'
import { useState, useEffect } from 'react'
import StudentCredits from './StudentCredits'

const quotes = [
  {
    text: 'Nada Brahma—The Universe is Sound. In the beginning was the Word, and the Word was with God.',
    source: 'Ancient Vedic Wisdom',
  },
  {
    text: 'Sound is the essence of all creation. Through sacred architecture, we create spaces where sound can transform consciousness.',
    source: 'Temple Architecture Principles',
  },
  {
    text: 'When the bell rings, the sound travels not just through air, but through time, connecting us to millennia of worship.',
    source: 'Acoustic Heritage',
  },
]

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [currentQuote, setCurrentQuote] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-dark-300/80 border-t border-sandstone-800/30">
      {/* Quote Section */}
      <div className="section-padding text-center">
        <motion.div
          key={currentQuote}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <blockquote className="text-2xl md:text-3xl font-serif text-sandstone-200 italic leading-relaxed mb-4">
            "{quotes[currentQuote].text}"
          </blockquote>
          <p className="text-sandstone-500 text-lg">
            — {quotes[currentQuote].source}
          </p>
        </motion.div>
      </div>

      {/* Divider */}
      <div className="flex justify-center mb-8">
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent" />
      </div>

      {/* Footer Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 xl:px-24 pb-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-xl font-serif text-primary-300 mb-4">
              The Acoustics of Ancient Indian Temples
            </h4>
            <p className="text-sandstone-400 leading-relaxed">
              Exploring where architecture, sound, and spirituality converge in 
              the sacred spaces of ancient India.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-serif text-primary-300 mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-sandstone-400">
              <li>
                <a href="#introduction" className="hover:text-primary-300 transition-colors">
                  Introduction
                </a>
              </li>
              <li>
                <a href="#science" className="hover:text-primary-300 transition-colors">
                  Science of Acoustics
                </a>
              </li>
              <li>
                <a href="#architecture" className="hover:text-primary-300 transition-colors">
                  Architectural Elements
                </a>
              </li>
              <li>
                <a href="#case-studies" className="hover:text-primary-300 transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#additional-temples" className="hover:text-primary-300 transition-colors">
                  More Temples
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif text-primary-300 mb-4">
              Connect
            </h4>
            <p className="text-sandstone-400 leading-relaxed mb-4">
              Have questions? Chat with our Temple Acoustics AI to learn more 
              about the science and spirituality of sound.
            </p>
            <button
              onClick={() => {
                const chatbot = document.getElementById('chatbot-trigger')
                chatbot?.click()
              }}
              className="text-primary-400 hover:text-primary-300 transition-colors"
            >
              Open Chatbot →
            </button>
          </div>
        </div>

        {/* Credits */}
        <div className="border-t border-sandstone-800/30 pt-8 text-center">
          <p className="text-sandstone-500 text-sm">
            Built with reverence for ancient wisdom and modern science
          </p>
          <p className="text-sandstone-600 text-xs mt-2">
            © {new Date().getFullYear()} Temple Acoustics. Educational project showcasing 
            the intersection of architecture, acoustics, and spirituality.
          </p>
        </div>
      </div>

      {/* Student Credits */}
      <StudentCredits />

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={
          showScrollTop
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0 }
        }
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-24 left-6 z-30 w-12 h-12 rounded-full bg-primary-500 text-dark-200 flex items-center justify-center shadow-lg hover:shadow-primary-500/50 transition-all duration-300"
      >
        <FiArrowUp size={20} />
      </motion.button>
    </footer>
  )
}
