'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const caseStudies = [
  {
    name: 'Brihadeeswarar Temple',
    location: 'Thanjavur, Tamil Nadu',
    period: '11th Century CE',
    image: '/images/brihadeeswarar-temple-thanjavur.webp',
    acousticPhenomenon: 'Resonant Echo Chamber',
    description: 'The massive granite structure creates a unique acoustic phenomenon. The main hall has a reverberation time of over 6 seconds, making even a whisper audible throughout the space. The temple\'s 66-meter tall vimana (tower) acts as a massive acoustic resonator.',
    keyFeatures: [
      'Reverberation time of 6+ seconds',
      'Granite construction amplifies low frequencies',
      'Whispering gallery effect in the sanctum',
      'Sound travels through underground passages',
    ],
    didYouKnow: 'The entire structure was built without using binding materials—gravity and precise stone placement create the acoustic properties.',
  },
  {
    name: 'Meenakshi Temple',
    location: 'Madurai, Tamil Nadu',
    period: '14th-17th Century CE',
    image: '/images/MeenakshiAmmanTemple.jpg',
    acousticPhenomenon: 'Harmonic Pillar Resonance',
    description: 'The Thousand Pillar Hall is a masterpiece of acoustic engineering. Each pillar produces a different musical note when struck, but together they create harmonious resonance. The spacing between pillars follows Fibonacci sequences, creating natural frequency modulation.',
    keyFeatures: [
      '1000 pillars, each producing distinct musical notes',
      'Fibonacci-based spacing for natural harmonics',
      'Collective chanting creates beat frequencies',
      'Dome focusing sound at specific points',
    ],
    didYouKnow: 'When chants reach 108 Hz (the sacred frequency), all pillars resonate in unison, creating an overwhelming sense of divine presence.',
  },
  {
    name: 'Konark Sun Temple',
    location: 'Konark, Odisha',
    period: '13th Century CE',
    image: '/images/konark_sun.webp',
    acousticPhenomenon: 'Solar Frequency Alignment',
    description: 'The temple is designed to resonate with frequencies associated with solar cycles. The massive stone chariot structure creates standing waves that align with circadian rhythms. Morning chants at sunrise create maximum resonance.',
    keyFeatures: [
      'Designed to amplify sunrise chants',
      'Stone wheels create circular sound propagation',
      'Lion sculptures act as acoustic diffusers',
      'Underground chambers amplify bass frequencies',
    ],
    didYouKnow: 'The temple\'s main hall amplifies frequencies between 7.83 Hz (Schumann resonance) and 14 Hz (alpha brain waves), promoting deep meditation states.',
  },
  {
    name: 'Vitthala Temple',
    location: 'Hampi, Karnataka',
    period: '16th Century CE',
    image: '/images/vitthala.jpg',
    acousticPhenomenon: 'Musical Pillars',
    description: 'The most famous example of acoustic architecture. The temple features pillars that produce different musical notes when struck. Each pillar is carved from a single stone, with hollow cavities tuned to specific frequencies. The pillars can play entire ragas (musical scales).',
    keyFeatures: [
      '56 pillars producing distinct musical notes',
      'Each pillar plays multiple notes (7-8 per pillar)',
      'Can play full ragas and compositions',
      'Pillars carved from single granite blocks',
    ],
    didYouKnow: 'Modern analysis shows the pillars resonate at frequencies corresponding to traditional Indian musical scales, suggesting builders had advanced knowledge of harmonics and frequency relationships.',
  },
]

export default function CaseStudies() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedIndex, setSelectedIndex] = useState(0)

  return (
    <section ref={ref} id="case-studies" className="section-padding relative bg-dark-300/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-serif text-gradient mb-6">
            Case Studies
          </h2>
          <p className="text-xl text-sandstone-400 max-w-3xl mx-auto">
            Examining real temples where acoustic engineering reaches its pinnacle
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {caseStudies.map((study, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedIndex(index)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                selectedIndex === index
                  ? 'bg-primary-500 text-dark-200 shadow-lg shadow-primary-500/50'
                  : 'glass text-sandstone-300 hover:border-primary-500/50'
              }`}
            >
              {study.name}
            </motion.button>
          ))}
        </div>

        {/* Selected Case Study */}
        {caseStudies.map((study, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            animate={
              selectedIndex === index && isInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: 50 }
            }
            transition={{ duration: 0.5 }}
            className={`${selectedIndex === index ? 'block' : 'hidden'}`}
          >
            <div className="glass-strong rounded-2xl overflow-hidden">
              <div className="grid md:grid-cols-2 gap-8 p-8">
                <div>
                  <div className="mb-6">
                    <div className="text-sm text-sandstone-500 mb-2">
                      {study.location} • {study.period}
                    </div>
                    <h3 className="text-3xl font-serif text-primary-300 mb-2">
                      {study.name}
                    </h3>
                    <div className="text-lg text-copper-400 font-semibold">
                      {study.acousticPhenomenon}
                    </div>
                  </div>

                  <p className="text-sandstone-300 leading-relaxed mb-6 text-lg">
                    {study.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-xl font-serif text-sandstone-200 mb-3">
                      Key Acoustic Features:
                    </h4>
                    <ul className="space-y-2">
                      {study.keyFeatures.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sandstone-300">
                          <span className="text-primary-400 mr-3">◉</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="glass p-6 rounded-xl border-l-4 border-primary-500">
                    <div className="text-sm text-sandstone-500 uppercase mb-2">
                      Did You Know?
                    </div>
                    <p className="text-sandstone-200 italic">
                      {study.didYouKnow}
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={
                      selectedIndex === index
                        ? { scale: 1, opacity: 1 }
                        : { scale: 0.9, opacity: 0 }
                    }
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative h-full min-h-[400px] rounded-xl overflow-hidden"
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{
                        backgroundImage: `url(${study.image})`,
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-200 via-dark-200/80 to-transparent" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                      <div className="text-4xl font-serif text-primary-300 mb-2">
                        {study.name}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
