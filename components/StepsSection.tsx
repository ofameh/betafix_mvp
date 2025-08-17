'use client'

import { motion } from 'framer-motion'
import { ClipboardList, Users, CheckCircle } from 'lucide-react'

const steps = [
  {
    icon: ClipboardList,
    title: 'Submit Request',
    description: 'Tell us your problem, location, and preferred time.'
  },
  {
    icon: Users,
    title: 'Get Matched',
    description: 'We send you the best artisan available in your area.'
  },
  {
    icon: CheckCircle,
    title: 'Service Done',
    description: 'Fix is complete — you\'re covered with our guarantee.'
  }
]

export default function StepsSection() {
  return (
    <section className="bg-grey-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Get a Fix in 3 Steps</h2>
          <p className="text-xl text-grey-600 max-w-2xl mx-auto">
            Simple, fast, and reliable. Get professional artisan services in just three easy steps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card text-center hover:shadow-lg transition-shadow duration-300 relative group"
              whileHover={{ y: -5 }}
            >
              <motion.div 
                className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6 relative"
                whileHover={{ 
                  rotate: [0, -5, 5, 0],
                  scale: 1.1
                }}
                transition={{ duration: 0.3 }}
              >
                <step.icon className="w-8 h-8 text-white" />
                
                {/* Floating dots around icon */}
                <motion.div
                  className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full"
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                />
                <motion.div
                  className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-white rounded-full"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.8, 0.3]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.5 }}
                />
              </motion.div>
              
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-grey-600 leading-relaxed">
                {step.description}
              </p>
              
              {/* Step Number */}
              <motion.div 
                className="mt-6"
                whileHover={{ scale: 1.1 }}
              >
                <span className="inline-flex items-center justify-center w-8 h-8 bg-grey-200 rounded-full text-sm font-medium text-grey-700">
                  {index + 1}
                </span>
              </motion.div>
              
              {/* Connecting arrow (except for last step) */}
              {index < steps.length - 1 && (
                <motion.div
                  className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    className="w-8 h-8 bg-grey-100 rounded-full flex items-center justify-center"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  >
                    <svg className="w-4 h-4 text-grey-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
