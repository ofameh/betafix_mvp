'use client'

import { motion } from 'framer-motion'
import { CheckCircle, MapPin, Zap, Brain, Globe } from 'lucide-react'
import { useWaitlist } from '@/contexts/WaitlistContext'

const phases = [
  {
    id: 1,
    title: 'Phase 1 – MVP (Current)',
    icon: CheckCircle,
    details: [
      'On-demand vetted artisans (plumbing, electrical, carpentry, mechanics)',
      'Instant booking & secure payments',
      'Verified professional network with background checks and skill assessments',
    ],
  },
  {
    id: 2,
    title: 'Phase 2 – Smart Dispatch',
    icon: MapPin,
    details: [
      'Location-based matching and real-time GPS tracking',
      'BetaFix Shuttle: strategic transport system for faster artisan mobilization',
      'Transparent community rating and review system',
    ],
  },
  {
    id: 3,
    title: 'Phase 3 – BetaFix Express (Emergency)',
    icon: Zap,
    details: [
      '24/7 emergency hotline and instant "Fix Now" app button',
      '5-minute rapid response for life-threatening situations',
      'Priority-equipped response units with specialized safety protocols',
    ],
  },
  {
    id: 4,
    title: 'Phase 4 – AI & Predictive Optimization',
    icon: Brain,
    details: [
      'AI-powered Smart Matching Algorithm for optimal artisan selection',
      'Predictive analytics to anticipate service demand and optimize availability',
      'Automated resource allocation for peak efficiency and faster response times',
    ],
  },
  {
    id: 5,
    title: 'Phase 5 – Nationwide Growth',
    icon: Globe,
    details: [
      'Preventive maintenance subscriptions with AI-based service scheduling',
      'Nationwide coverage with regional artisan hubs',
      'Job empowerment and skill development programs for artisans',
    ],
  },
]

export default function RoadmapSection() {
  const { openWaitlist } = useWaitlist()
  
  return (
    <section className="bg-gradient-to-br from-grey-50 to-white py-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-black rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-black rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-black rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4">
            Our Roadmap to the Future
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-grey-600 max-w-3xl mx-auto">
            A strategic journey from MVP to nationwide impact, revolutionizing artisan services across Nigeria.
          </p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden xl:block relative">
          {/* Curved Timeline Path */}
          <div className="relative h-32 mb-16">
            <svg className="w-full h-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <defs>
                <linearGradient id="timelineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#000000" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#000000" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.3" />
                </linearGradient>
              </defs>
              {/* Main curved path */}
              <path
                d="M 50 60 Q 300 20 600 60 Q 900 100 1150 60"
                stroke="url(#timelineGradient)"
                strokeWidth="3"
                fill="none"
                className="timeline-path"
              />
              {/* Secondary path for depth */}
              <path
                d="M 50 65 Q 300 25 600 65 Q 900 105 1150 65"
                stroke="#E5E7EB"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          </div>

          {/* Phase Indicators */}
          <div className="grid grid-cols-5 gap-8">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Timeline Circle */}
                <motion.div
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-black rounded-full border-4 border-white shadow-lg z-10"
                  whileHover={{ scale: 1.2 }}
                  animate={{ 
                    boxShadow: [
                      "0 0 0 0 rgba(0,0,0,0.4)",
                      "0 0 0 10px rgba(0,0,0,0)",
                      "0 0 0 0 rgba(0,0,0,0)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                />
                
                {/* Connecting Line */}
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-px h-8 bg-grey-300" />
                
                {/* Content Card */}
                <div className="mt-12 bg-white rounded-2xl p-6 shadow-lg border border-grey-200 hover:shadow-xl transition-shadow duration-300">
                  <motion.div
                    className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-4 mx-auto"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <phase.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  
                  <h3 className="text-lg font-semibold text-black mb-3 text-center">{phase.title}</h3>
                  <ul className="text-sm text-grey-600 space-y-2">
                    {phase.details.map((detail, detailIndex) => (
                      <motion.li
                        key={detailIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 + detailIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start"
                      >
                        <span className="w-1.5 h-1.5 bg-black rounded-full mt-2 mr-2 flex-shrink-0" />
                        <span>{detail}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tablet Timeline */}
        <div className="hidden lg:block xl:hidden relative mb-16">
          <div className="grid grid-cols-3 gap-6">
            {phases.slice(0, 3).map((phase, index) => (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-grey-200 hover:shadow-xl transition-shadow duration-300">
                  <motion.div
                    className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-4 mx-auto"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <phase.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  
                  <h3 className="text-lg font-semibold text-black mb-3 text-center">{phase.title}</h3>
                  <ul className="text-sm text-grey-600 space-y-2">
                    {phase.details.map((detail, detailIndex) => (
                      <motion.li
                        key={detailIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 + detailIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start"
                      >
                        <span className="w-1.5 h-1.5 bg-black rounded-full mt-2 mr-2 flex-shrink-0" />
                        <span>{detail}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-6 mt-8">
            {phases.slice(3, 5).map((phase, index) => (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (index + 3) * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-grey-200 hover:shadow-xl transition-shadow duration-300">
                  <motion.div
                    className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-4 mx-auto"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <phase.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  
                  <h3 className="text-lg font-semibold text-black mb-3 text-center">{phase.title}</h3>
                  <ul className="text-sm text-grey-600 space-y-2">
                    {phase.details.map((detail, detailIndex) => (
                      <motion.li
                        key={detailIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: (index + 3) * 0.1 + detailIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start"
                      >
                        <span className="w-1.5 h-1.5 bg-black rounded-full mt-2 mr-2 flex-shrink-0" />
                        <span>{detail}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-8">
          {phases.map((phase, index) => (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Mobile Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-grey-300" />
              
              {/* Phase Circle */}
              <motion.div
                className="absolute left-0 top-6 w-12 h-12 bg-black rounded-full border-4 border-white shadow-lg z-10"
                whileHover={{ scale: 1.1 }}
                animate={{ 
                  boxShadow: [
                    "0 0 0 0 rgba(0,0,0,0.4)",
                    "0 0 0 8px rgba(0,0,0,0)",
                    "0 0 0 0 rgba(0,0,0,0)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              />
              
              {/* Content */}
              <div className="ml-20 bg-white rounded-2xl p-6 shadow-lg border border-grey-200">
                <motion.div
                  className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <phase.icon className="w-6 h-6 text-white" />
                </motion.div>
                
                <h3 className="text-lg font-semibold text-black mb-3">{phase.title}</h3>
                <ul className="text-sm text-grey-600 space-y-2">
                  {phase.details.map((detail, detailIndex) => (
                    <motion.li
                      key={detailIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 + detailIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start"
                    >
                      <span className="w-1.5 h-1.5 bg-black rounded-full mt-2 mr-2 flex-shrink-0" />
                      <span>{detail}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-black to-grey-800 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Join Us on This Journey</h3>
            <p className="text-grey-300 mb-6 max-w-2xl mx-auto">
              Be part of the revolution in artisan services. From our current MVP to nationwide impact, 
              every phase brings us closer to transforming how Nigeria gets things done.
            </p>
                         <motion.button
               onClick={openWaitlist}
               whileHover={{ scale: 1.02 }}
               whileTap={{ scale: 0.98 }}
               className="bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-grey-100 transition-colors"
             >
               Join the Waitlist
             </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
