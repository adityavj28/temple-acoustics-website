'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const students = [
  {
    name: 'Arnav Jain',
    id: '1RV22EE007',
  },
  {
    name: 'Aditya Vijay Vargiya',
    id: '1RV22EE005',
  },
]

export default function StudentCredits() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section ref={ref} className="py-12 border-t border-sandstone-800/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 xl:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h3 className="text-2xl md:text-3xl font-serif text-primary-300 mb-2">
            Project Credits
          </h3>
          <p className="text-sandstone-500 text-sm">
            Created by students of RV College of Engineering
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 mb-8">
          {students.map((student, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="glass px-8 py-4 rounded-xl border border-primary-500/20 hover:border-primary-500/50 transition-all duration-300 cursor-pointer group"
            >
              <div className="text-center">
                <motion.h4
                  className="text-lg md:text-xl font-serif text-sandstone-200 mb-1 group-hover:text-primary-300 transition-colors duration-300"
                  whileHover={{
                    textShadow: '0 0 20px rgba(242, 130, 20, 0.6)',
                  }}
                >
                  {student.name}
                </motion.h4>
                <p className="text-sm md:text-base text-primary-400 font-mono tracking-wider">
                  {student.id}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Professor Guidance Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <div className="inline-block glass px-6 py-4 rounded-xl border border-copper-500/30 hover:border-copper-500/50 transition-all duration-300">
            <p className="text-sandstone-400 text-sm md:text-base mb-1 italic">
              Under the guidance of
            </p>
            <h4 className="text-lg md:text-xl font-serif text-copper-300 mb-1">
              Dr. Raja Vidya Rao
            </h4>
            <p className="text-sandstone-500 text-xs md:text-sm">
              Assistant Professor, Department of Electrical and Electronics
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
