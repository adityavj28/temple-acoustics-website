'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function SoundWaves() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    let time = 0
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      const centerY = canvas.height / 2
      const numWaves = 5
      const waveSpacing = canvas.width / (numWaves + 1)

      for (let i = 0; i < numWaves; i++) {
        const x = waveSpacing * (i + 1)
        const amplitude = 30 + Math.sin(time * 0.5 + i) * 10
        const frequency = 0.02 + i * 0.01

        ctx.beginPath()
        ctx.strokeStyle = `rgba(242, 130, 20, ${0.2 + i * 0.1})`
        ctx.lineWidth = 2

        for (let px = 0; px < canvas.width; px += 2) {
          const y = centerY + Math.sin((px * frequency) + (time * 0.1) + i) * amplitude
          if (px === 0) {
            ctx.moveTo(px, y)
          } else {
            ctx.lineTo(px, y)
          }
        }

        ctx.stroke()
      }

      time += 0.5
      animationFrameRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 opacity-30 pointer-events-none"
      style={{ mixBlendMode: 'screen' }}
    />
  )
}
