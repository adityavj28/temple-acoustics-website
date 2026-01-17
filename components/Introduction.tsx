'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Introduction() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="introduction" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-serif text-gradient mb-6">
            Nada Brahma
          </h2>
          <p className="text-xl text-sandstone-400 italic">
            "The Universe is Sound"
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-3xl font-serif text-primary-300 mb-6">
              The Primacy of Sound
            </h3>
            <p className="text-sandstone-300 leading-relaxed text-lg mb-4">
              In ancient Indian philosophy, sound (Nada) was considered the fundamental 
              building block of the universe. The Vedic texts describe how the cosmos 
              itself emerged from primordial sound—Om, the first vibration that gave 
              birth to all existence.
            </p>
            <p className="text-sandstone-300 leading-relaxed text-lg">
              This profound understanding shaped temple architecture for millennia. 
              Every curve, every dimension, every material choice was made with 
              acoustics in mind, creating spaces where sound could reverberate, 
              resonate, and transform consciousness.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass p-8 rounded-2xl"
          >
            <h4 className="text-2xl font-serif text-copper-400 mb-4">
              Sacred Resonance
            </h4>
            <ul className="space-y-4 text-sandstone-300">
              <li className="flex items-start">
                <span className="text-primary-400 mr-3">○</span>
                <span>Chanting (Mantras) — Structured sound patterns for meditation</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-400 mr-3">○</span>
                <span>Bells — Frequencies that clear mental clutter</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-400 mr-3">○</span>
                <span>Drums — Rhythmic patterns syncing with heartbeats</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-400 mr-3">○</span>
                <span>Echo Chambers — Amplifying prayers for cosmic connection</span>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="glass-strong p-8 md:p-12 rounded-2xl text-center"
        >
          <blockquote className="text-2xl md:text-3xl font-serif text-sandstone-200 italic leading-relaxed">
            "In the beginning was the Word, and the Word was with God, and the Word was God."
            <br />
            <span className="text-lg text-sandstone-400 mt-4 block">
              — Ancient Wisdom on the Power of Sound
            </span>
          </blockquote>
        </motion.div>
      </div>
    </section>
  )
}
