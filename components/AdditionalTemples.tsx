'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FiPlay, FiChevronDown, FiChevronUp } from 'react-icons/fi'

const additionalTemples = [
  {
    name: 'Ramanathaswamy Temple',
    location: 'Rameswaram, Tamil Nadu',
    period: '12th-16th Century CE',
    image: '/images/Ramanathaswamy_Temple1765267814.webp',
    audio: '/images/big-temple-27726.mp3',
    acousticFeature: 'Corridor Echo Resonance',
    description: 'The temple features one of the longest corridors in India (1200 meters). The corridor creates a unique echo effect where sound travels along the length, amplifying chants and prayers. The precise spacing of pillars and the corridor height create standing waves that enhance spiritual chants.',
    acousticExplanation: 'The corridor acts as a massive waveguide, channeling sound waves along its length. Pillars spaced at specific intervals create constructive interference at chanting frequencies (85-255 Hz). The stone construction reflects sound with minimal absorption, allowing reverberation times of 5-7 seconds. This creates an immersive acoustic environment where collective chants resonate throughout the entire corridor.',
    architectureEnhancement: 'The corridor\'s width (6-9 meters) and height (22 meters) follow harmonic ratios that naturally amplify human voice frequencies. The massive granite pillars act as acoustic reflectors, while the vaulted ceiling directs sound waves horizontally along the corridor. This architectural design transforms the space into a natural amplifier for devotional chants.',
    uniqueFacts: [
      'Longest temple corridor in India (1200 meters)',
      'Echo delay of 2-3 seconds creates ethereal atmosphere',
      'Pillars create standing waves at specific frequencies',
      'Sound travels the entire corridor length without significant loss',
    ],
  },
  {
    name: 'Thirunavaya Temple',
    location: 'Thirunavaya, Kerala',
    period: '8th-13th Century CE',
    image: '/images/thirunavaya-navamukunda-temple-malappuram-10-20230403143551161482.webp',
    audio: '/images/cyber-temple-65166.mp3',
    acousticFeature: 'River Resonance Effect',
    description: 'Located on the banks of the Bharathapuzha River, this temple uses water as an acoustic element. The temple\'s mandapa is positioned to reflect sound off the water surface, creating a unique reverberation pattern. The combination of stone structure and water creates frequencies that enhance meditation.',
    acousticExplanation: 'The temple\'s proximity to the river creates a natural acoustic chamber where sound reflects between the temple walls and the water surface. Water reflects sound waves efficiently, creating standing wave patterns. The mandapa\'s dimensions are calculated to resonate with the fundamental frequency of the space, amplified by the water\'s reflective properties. This creates a unique acoustic environment where chants seem to come from multiple directions simultaneously.',
    architectureEnhancement: 'The mandapa faces the river, with its open design allowing sound to interact with water. The curved roof directs sound downward, where it reflects off the water surface and back into the temple space. This creates a natural feedback loop that amplifies specific frequencies. The temple\'s stone walls have minimal absorption, preserving the water-enhanced reverberation.',
    uniqueFacts: [
      'Unique water-surface acoustic reflection',
      'Sound creates circular patterns between walls and water',
      'Natural frequency modulation from river sounds',
      'Amplifies meditation-inducing frequencies (40-100 Hz)',
    ],
  },
  {
    name: 'Padmanabhaswamy Temple',
    location: 'Thiruvananthapuram, Kerala',
    period: '8th-16th Century CE',
    image: '/images/padmanabhaswamy_temple.webp',
    audio: '/images/astri-sound-bit-012-suspence-temple-trumpet-humms-22661.mp3',
    acousticFeature: 'Underground Chamber Resonance',
    description: 'The temple features massive underground chambers and vaults that create profound bass resonance. The stone construction and chamber dimensions amplify low-frequency chants and mantras, creating a powerful vibrational experience. The main sanctum uses these underground spaces as resonant cavities.',
    acousticExplanation: 'The underground chambers act as massive bass resonators, amplifying frequencies below 100 Hz. When chants are performed in the main sanctum, sound waves travel through connecting passages to these underground chambers. The chambers resonate at specific low frequencies, creating standing waves that feed back into the main temple space. This creates an overwhelming sense of presence, as if the entire structure is vibrating with the chant. The stone construction preserves low-frequency energy exceptionally well.',
    architectureEnhancement: 'The temple\'s architecture creates a complex acoustic system where the main sanctum connects to multiple underground chambers through narrow passages. These passages act as acoustic filters, allowing only low frequencies to pass through effectively. The chambers themselves are sized to create resonant frequencies at 40-80 Hz, corresponding to theta brain waves associated with deep meditation. The stone materials reflect and preserve these frequencies for extended periods.',
    uniqueFacts: [
      'Underground chambers create powerful bass resonance',
      'Low-frequency amplification (40-100 Hz)',
      'Multiple connected chambers create complex standing waves',
      'Sound vibrations can be felt throughout the body',
    ],
  },
  {
    name: 'Murudeshwar Temple',
    location: 'Murudeshwara, Karnataka',
    period: '14th Century CE (renovated)',
    image: '/images/Murudeshwar-Temple.jpg',
    audio: '/images/astri-sound-bit-012-suspence-temple-trumpet-humms-22661 2.mp3',
    acousticFeature: 'Coastal Acoustic Enhancement',
    description: 'Located on the Arabian Sea coast, this temple uses ocean sounds and coastal acoustics to enhance the spiritual experience. The temple\'s open mandapa design allows sea breeze and ocean sounds to merge with chants, creating a unique multi-layered acoustic environment. The gopuram (tower) acts as an acoustic chimney directing sound seaward.',
    acousticExplanation: 'The coastal location creates a unique acoustic environment where temple sounds merge with natural ocean frequencies. Ocean waves produce frequencies around 0.05-1 Hz (infrasound) that can be perceived as vibrations. The temple architecture amplifies this effect, with the gopuram directing sound waves that interact with the sea. The open mandapa design allows sea breeze to carry sound, while also letting natural ocean sounds enhance the acoustic ambience. The stone construction preserves the combination of temple chants and ocean sounds, creating a multi-layered acoustic experience.',
    architectureEnhancement: 'The temple\'s design maximizes interaction with the coastal environment. The gopuram\'s height and shape create an acoustic chimney effect, directing sound seaward while allowing ocean sounds to enter. The open mandapa has minimal acoustic barriers, enabling natural sound blending. The stone materials reflect both temple sounds and natural frequencies, creating a harmonious acoustic environment. The temple\'s position relative to the sea creates standing wave patterns where man-made and natural sounds reinforce each other.',
    uniqueFacts: [
      'Ocean sounds enhance temple acoustics naturally',
      'Coastal breeze carries sound for long distances',
      'Gopuram directs sound waves toward the sea',
      'Multi-layered acoustic experience (temple + ocean)',
    ],
  },
]

export default function AdditionalTemples() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [playingAudio, setPlayingAudio] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const handlePlayAudio = (audioUrl: string, templeName: string) => {
    // Stop currently playing audio if any
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }

    // Create new audio element
    const audio = new Audio(audioUrl)
    audioRef.current = audio

    if (playingAudio === audioUrl) {
      // If same audio is playing, stop it
      audio.pause()
      setPlayingAudio(null)
    } else {
      // Play new audio
      audio.play().catch((error) => {
        console.error('Error playing audio:', error)
        alert(`Unable to play audio for ${templeName}. Please check if the file exists.`)
      })
      setPlayingAudio(audioUrl)

      // Reset when audio ends
      audio.onended = () => {
        setPlayingAudio(null)
      }
    }
  }

  return (
    <section ref={ref} id="additional-temples" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-serif text-gradient mb-6">
            More South Indian Temples
          </h2>
          <p className="text-xl text-sandstone-400 max-w-3xl mx-auto">
            Exploring additional temples where acoustic engineering creates extraordinary spiritual experiences
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {additionalTemples.map((temple, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="glass rounded-2xl overflow-hidden group cursor-pointer"
            >
              {/* Image Section */}
              <div className="relative h-64 overflow-hidden">
                <motion.div
                  animate={{
                    scale: hoveredIndex === index ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${temple.image})`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-200 via-dark-200/60 to-transparent" />
                </motion.div>
                
                {/* Overlay Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <h3 className="text-2xl md:text-3xl font-serif text-primary-300 mb-2">
                    {temple.name}
                  </h3>
                  <p className="text-sm text-sandstone-400 mb-1">
                    {temple.location}
                  </p>
                  <p className="text-xs text-sandstone-500">
                    {temple.period}
                  </p>
                </div>

                {/* Acoustic Feature Badge */}
                <div className="absolute top-4 right-4">
                  <div className="glass px-4 py-2 rounded-lg border border-primary-500/30">
                    <p className="text-xs text-primary-300 font-semibold">
                      {temple.acousticFeature}
                    </p>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <p className="text-sandstone-300 leading-relaxed mb-4">
                  {temple.description}
                </p>

                {/* Unique Facts */}
                <div className="mb-4">
                  <h4 className="text-sm font-serif text-sandstone-400 mb-2 uppercase tracking-wider">
                    Key Features
                  </h4>
                  <ul className="space-y-1">
                    {temple.uniqueFacts.map((fact, idx) => (
                      <li key={idx} className="flex items-start text-sm text-sandstone-400">
                        <span className="text-primary-400 mr-2 mt-1">◉</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mb-4">
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation()
                      if (temple.audio) {
                        handlePlayAudio(temple.audio, temple.name)
                      } else {
                        alert(`Audio not available for ${temple.name}`)
                      }
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-semibold transition-all duration-300 ${
                      playingAudio === temple.audio
                        ? 'bg-primary-500 text-dark-200 border-primary-500'
                        : 'bg-primary-500/20 border-primary-500/30 text-primary-300 hover:bg-primary-500/30'
                    }`}
                  >
                    <FiPlay size={16} />
                    {playingAudio === temple.audio ? 'Playing...' : 'Listen to Effect'}
                  </motion.button>

                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation()
                      setExpandedIndex(expandedIndex === index ? null : index)
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 glass rounded-lg text-sandstone-300 text-sm font-semibold hover:border-primary-500/50 transition-all duration-300"
                  >
                    {expandedIndex === index ? (
                      <>
                        <FiChevronUp size={16} />
                        Less
                      </>
                    ) : (
                      <>
                        <FiChevronDown size={16} />
                        More Info
                      </>
                    )}
                  </motion.button>
                </div>

                {/* Expandable Section */}
                <motion.div
                  initial={false}
                  animate={{
                    height: expandedIndex === index ? 'auto' : 0,
                    opacity: expandedIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 border-t border-sandstone-800/30 space-y-4">
                    <div>
                      <h4 className="text-sm font-serif text-primary-300 mb-2">
                        Acoustic Explanation
                      </h4>
                      <p className="text-sm text-sandstone-300 leading-relaxed">
                        {temple.acousticExplanation}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-serif text-primary-300 mb-2">
                        How Architecture Enhances Acoustics
                      </h4>
                      <p className="text-sm text-sandstone-300 leading-relaxed">
                        {temple.architectureEnhancement}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Hover Glow Effect */}
              <motion.div
                className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  boxShadow: '0 0 30px rgba(242, 130, 20, 0.3)',
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
