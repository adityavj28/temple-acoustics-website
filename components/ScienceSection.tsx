'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const scienceTopics = [
  {
    title: 'Resonance',
    description: 'When a sound wave matches the natural frequency of a structure, it creates resonance—amplifying the sound dramatically. Ancient builders understood this intuitively, designing chambers that resonate at specific frequencies.',
    formula: 'f = v / λ',
    formulaDesc: 'Frequency equals velocity divided by wavelength',
    color: 'primary',
  },
  {
    title: 'Reverberation',
    description: 'The persistence of sound after the source stops. Temples were designed with optimal reverberation times—long enough to create a sense of sacred space, short enough to maintain clarity.',
    formula: 'RT = 0.16 × V / A',
    formulaDesc: 'Reverberation time depends on volume and absorption',
    color: 'copper',
  },
  {
    title: 'Echo Control',
    description: 'Strategic placement of surfaces creates controlled echoes. Certain frequencies bounce in specific patterns, creating a sense of three-dimensional sound that seems to emanate from everywhere.',
    formula: 'd = (v × t) / 2',
    formulaDesc: 'Distance calculated from echo delay time',
    color: 'sandstone',
  },
  {
    title: 'Standing Waves',
    description: 'When waves reflect back and forth, they create standing wave patterns with nodes and antinodes. Worshipers standing at antinodes experience maximum sound intensity.',
    formula: 'λ = 2L / n',
    formulaDesc: 'Wavelength in relation to chamber length',
    color: 'primary',
  },
  {
    title: 'Frequency Amplification',
    description: 'The human voice ranges from 85 Hz to 255 Hz. Temple chambers were designed to amplify these frequencies, making chants and mantras more powerful and emotionally resonant.',
    formula: 'Gain = 20 log₁₀(P₂/P₁)',
    formulaDesc: 'Amplification gain in decibels',
    color: 'copper',
  },
  {
    title: 'Brain Wave Synchronization',
    description: 'Rhythmic sounds at specific frequencies (40-100 Hz) can entrain brain waves, inducing states of deep meditation. Chants and bells were tuned to these frequencies.',
    formula: 'f = 1 / T',
    formulaDesc: 'Frequency is the inverse of period',
    color: 'sandstone',
  },
]

export default function ScienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section ref={ref} id="science" className="section-padding relative bg-dark-300/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-serif text-gradient mb-6">
            The Science of Temple Acoustics
          </h2>
          <p className="text-xl text-sandstone-400 max-w-3xl mx-auto">
            Ancient wisdom meets modern physics—discover how Indian temples manipulate sound through precise architectural principles
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scienceTopics.map((topic, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`glass p-6 rounded-xl cursor-pointer transition-all duration-300 ${
                hoveredIndex === index ? 'scale-105 border-primary-500/50' : ''
              }`}
            >
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${
                  topic.color === 'primary' ? 'bg-primary-500/20' :
                  topic.color === 'copper' ? 'bg-copper-500/20' :
                  'bg-sandstone-500/20'
                }`}>
                  <span className={`font-bold text-xl ${
                    topic.color === 'primary' ? 'text-primary-400' :
                    topic.color === 'copper' ? 'text-copper-400' :
                    'text-sandstone-400'
                  }`}>
                    {index + 1}
                  </span>
                </div>
                <h3 className={`text-2xl font-serif ${
                  topic.color === 'primary' ? 'text-primary-300' :
                  topic.color === 'copper' ? 'text-copper-300' :
                  'text-sandstone-300'
                }`}>
                  {topic.title}
                </h3>
              </div>
              
              <p className="text-sandstone-300 leading-relaxed mb-4">
                {topic.description}
              </p>

              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ 
                  opacity: hoveredIndex === index ? 1 : 0,
                  height: hoveredIndex === index ? 'auto' : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className={`glass p-4 rounded-lg border ${
                  topic.color === 'primary' ? 'bg-primary-500/10 border-primary-500/20' :
                  topic.color === 'copper' ? 'bg-copper-500/10 border-copper-500/20' :
                  'bg-sandstone-500/10 border-sandstone-500/20'
                }`}>
                  <div className="font-mono text-primary-400 text-lg mb-2">
                    {topic.formula}
                  </div>
                  <div className="text-sm text-sandstone-400">
                    {topic.formulaDesc}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Interactive wave visualization */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 glass p-8 rounded-2xl"
        >
          <h3 className="text-3xl font-serif text-primary-300 mb-6 text-center">
            Sound Wave Visualization
          </h3>
          <WaveVisualization />
        </motion.div>
      </div>
    </section>
  )
}

function WaveVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = 200

    let time = 0
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      const centerY = canvas.height / 2
      
      // Draw multiple waves
      for (let i = 0; i < 3; i++) {
        ctx.beginPath()
        ctx.strokeStyle = `rgba(242, ${130 + i * 20}, 20, ${0.6 - i * 0.15})`
        ctx.lineWidth = 2

        for (let x = 0; x < canvas.width; x++) {
          const y = centerY + 
            Math.sin((x * 0.02) + (time * 0.1) + i) * (30 - i * 10) +
            Math.sin((x * 0.05) + (time * 0.15) + i * 2) * (10 - i * 3)
          
          if (x === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }

        ctx.stroke()
      }

      time += 1
      requestAnimationFrame(animate)
    }

    animate()
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full rounded-lg"
    />
  )
}
