'use client'

import { motion } from 'framer-motion'

export default function FloatingBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <motion.div
        className="absolute top-20 left-10 w-2 h-2 bg-grey-300 rounded-full"
        animate={{ 
          y: [0, -20, 0],
          opacity: [0.3, 0.8, 0.3]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-40 right-20 w-1 h-1 bg-grey-400 rounded-full"
        animate={{ 
          y: [0, 15, 0],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute top-80 left-1/4 w-1.5 h-1.5 bg-grey-200 rounded-full"
        animate={{ 
          x: [0, 10, 0],
          opacity: [0.4, 0.9, 0.4]
        }}
        transition={{ duration: 5, repeat: Infinity, delay: 2 }}
      />
      <motion.div
        className="absolute bottom-40 right-1/3 w-1 h-1 bg-grey-300 rounded-full"
        animate={{ 
          y: [0, -10, 0],
          opacity: [0.3, 0.7, 0.3]
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
      />
    </div>
  )
}
