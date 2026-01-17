'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const elements = [
  {
    name: 'Garbhagriha',
    sanskrit: 'गर्भगृह',
    english: 'Sanctum Sanctorum',
    description: 'The innermost chamber housing the deity. Designed with precise dimensions to create a resonant cavity at specific frequencies. The small volume amplifies chants and mantras, creating an intimate connection with the divine.',
    acousticFeature: 'Resonant cavity amplifying frequencies 100-200 Hz',
    geometry: 'Square or rectangular, typically with 1:1 or 1:√2 proportions',
    color: 'primary',
  },
  {
    name: 'Shikhara',
    sanskrit: 'शिखर',
    english: 'Tower/Spire',
    description: 'The towering structure above the sanctum. Its curved or pyramidal shape directs sound upward, creating an acoustic chimney effect. The tapering form focuses sound waves, making prayers feel as if they rise to the heavens.',
    acousticFeature: 'Acoustic chimney directing sound vertically',
    geometry: 'Curvilinear or pyramidal, following fractal patterns',
    color: 'copper',
  },
  {
    name: 'Mandapa',
    sanskrit: 'मंडप',
    english: 'Pillared Hall',
    description: 'The open hall with ornate pillars. Each pillar spacing follows acoustic principles—too close creates interference, too far loses coherence. The rhythmic arrangement creates a natural echo chamber for collective chanting.',
    acousticFeature: 'Echo chamber with optimized reverberation time',
    geometry: 'Rectangular hall with regularly spaced columns',
    color: 'sandstone',
  },
  {
    name: 'Stone Selection',
    sanskrit: 'शिला',
    english: 'Sacred Stones',
    description: 'Granite, sandstone, and marble were chosen not just for durability, but for their acoustic properties. Different stones have different densities and resonant frequencies. Granite reflects sound crisply, sandstone absorbs subtle frequencies, creating warm tones.',
    acousticFeature: 'Frequency-dependent absorption and reflection',
    geometry: 'Selected based on density and crystalline structure',
    color: 'primary',
  },
  {
    name: 'Pillar Spacing',
    sanskrit: 'स्तंभ',
    english: 'Acoustic Columns',
    description: 'The distance between pillars was calculated based on sound wavelength. When chanting at 100 Hz, pillars spaced at multiples of the wavelength create constructive interference, amplifying the sound naturally.',
    acousticFeature: 'Constructive interference at chant frequencies',
    geometry: 'Spacing = n × (v / 2f) where n is an integer',
    color: 'copper',
  },
  {
    name: 'Dome Geometry',
    sanskrit: 'गुम्बद',
    english: 'Resonant Dome',
    description: 'Domes create natural focal points where sound converges. The curvature focuses sound waves, creating "whispering galleries" where a whisper at one point can be heard clearly at another. This was used to make prayers audible throughout the temple.',
    acousticFeature: 'Sound focusing and whispering gallery effect',
    geometry: 'Hemispherical or elliptical curves following golden ratio',
    color: 'sandstone',
  },
]

export default function ArchitecturalElements() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="architecture" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-serif text-gradient mb-6">
            Architectural Elements
          </h2>
          <p className="text-xl text-sandstone-400 max-w-3xl mx-auto">
            Every element of temple architecture serves both aesthetic and acoustic purposes
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {elements.map((element, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass p-6 rounded-xl hover:scale-105 transition-transform duration-300"
            >
              <div className="mb-4">
                <h3 className={`text-2xl font-serif mb-2 ${
                  element.color === 'primary' ? 'text-primary-300' :
                  element.color === 'copper' ? 'text-copper-300' :
                  'text-sandstone-300'
                }`}>
                  {element.name}
                </h3>
                <p className="text-lg text-sandstone-500 font-serif mb-1">
                  {element.sanskrit}
                </p>
                <p className="text-sm text-sandstone-400 italic">
                  {element.english}
                </p>
              </div>

              <p className="text-sandstone-300 leading-relaxed mb-4">
                {element.description}
              </p>

              <div className={`glass p-4 rounded-lg border mb-3 ${
                element.color === 'primary' ? 'bg-primary-500/10 border-primary-500/20' :
                element.color === 'copper' ? 'bg-copper-500/10 border-copper-500/20' :
                'bg-sandstone-500/10 border-sandstone-500/20'
              }`}>
                <div className="text-xs text-sandstone-500 uppercase mb-1">Acoustic Feature</div>
                <div className={`text-sm ${
                  element.color === 'primary' ? 'text-primary-300' :
                  element.color === 'copper' ? 'text-copper-300' :
                  'text-sandstone-300'
                }`}>
                  {element.acousticFeature}
                </div>
              </div>

              <div className="glass p-4 rounded-lg bg-dark-100/40 border border-sandstone-800/30">
                <div className="text-xs text-sandstone-500 uppercase mb-1">Geometry</div>
                <div className="text-sm text-sandstone-300">
                  {element.geometry}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
