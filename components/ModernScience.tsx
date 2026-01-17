'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const modernConnections = [
  {
    title: 'Cymatics',
    description: 'The study of visible sound vibration. Modern cymatics experiments show how sound creates geometric patterns—the same patterns found in mandalas and temple architecture. Ancient builders may have understood this intuitively.',
    icon: '🌀',
    color: 'primary',
  },
  {
    title: 'Meditation & Brain Waves',
    description: 'Neuroscience confirms that rhythmic sounds at specific frequencies (40-100 Hz) entrain brain waves, inducing theta and gamma states associated with deep meditation and spiritual experiences. Temple chants naturally fall in these ranges.',
    icon: '🧠',
    color: 'copper',
  },
  {
    title: 'Architectural Acoustics',
    description: 'Modern concert halls apply principles discovered in temples: optimal reverberation times, sound focusing, frequency-specific amplification. The science of architectural acoustics validates ancient wisdom.',
    icon: '🎵',
    color: 'sandstone',
  },
  {
    title: 'Resonance & Healing',
    description: 'Sound therapy and vibroacoustic healing use specific frequencies to promote wellness. Research shows resonant frequencies can reduce stress, improve focus, and enhance well-being—effects ancient worshipers experienced.',
    icon: '💎',
    color: 'primary',
  },
]

export default function ModernScience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="modern-science" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-serif text-gradient mb-6">
            Modern Science Validation
          </h2>
          <p className="text-xl text-sandstone-400 max-w-3xl mx-auto">
            Ancient wisdom meets contemporary research—discover how modern science confirms the acoustic principles of temple architecture
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {modernConnections.map((connection, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass p-8 rounded-xl hover:scale-105 transition-transform duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="text-5xl mr-4">{connection.icon}</div>
                <h3 className={`text-2xl font-serif ${
                  connection.color === 'primary' ? 'text-primary-300' :
                  connection.color === 'copper' ? 'text-copper-300' :
                  'text-sandstone-300'
                }`}>
                  {connection.title}
                </h3>
              </div>
              <p className="text-sandstone-300 leading-relaxed text-lg">
                {connection.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="glass-strong p-8 md:p-12 rounded-2xl text-center"
        >
          <h3 className="text-3xl font-serif text-primary-300 mb-6">
            The Bridge Between Ages
          </h3>
          <p className="text-sandstone-300 leading-relaxed text-lg max-w-4xl mx-auto mb-6">
            What ancient builders understood intuitively, modern science now measures and explains. 
            The acoustic principles embedded in temple architecture—resonance, frequency, vibration, 
            and their effects on human consciousness—are being validated by contemporary research 
            in neuroscience, physics, and architectural acoustics.
          </p>
          <p className="text-sandstone-400 text-lg italic max-w-3xl mx-auto">
            The convergence of ancient wisdom and modern science reveals that sound is not merely 
            heard—it shapes consciousness, influences emotions, and connects us to something greater 
            than ourselves.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
