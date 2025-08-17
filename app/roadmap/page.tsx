'use client'

import { motion } from 'framer-motion'
import { Calendar, CheckCircle, Clock, ArrowRight, Rocket, Car, Building, Globe, Zap } from 'lucide-react'
import { useWaitlist } from '@/contexts/WaitlistContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingBackground from '@/components/FloatingBackground'

const roadmapPhases = [
  {
    phase: 'Phase 1',
    title: 'MVP (Current)',
    description: 'On-demand vetted artisans with instant booking and secure payments',
    icon: Rocket,
    status: 'In Progress',
    features: [
      'On-demand vetted artisans (plumbing, electrical, carpentry, mechanics)',
      'Instant booking & secure payments',
      'Verified professional network with background checks and skill assessments'
    ],
    color: 'bg-grey-100 text-black'
  },
  {
    phase: 'Phase 2',
    title: 'Smart Dispatch',
    description: 'Location-based matching and real-time GPS tracking',
    icon: Car,
    status: 'Planned',
    features: [
      'Location-based matching and real-time GPS tracking',
      'BetaFix Transit: strategic transport system for faster artisan mobilization',
      'Transparent community rating and review system'
    ],
    color: 'bg-grey-100 text-black'
  },
  {
    phase: 'Phase 3',
    title: 'BetaFix Express (Emergency)',
    description: '24/7 emergency hotline and instant response system',
    icon: Building,
    status: 'Planned',
    features: [
      '24/7 emergency hotline and instant "Fix Now" app button',
      '5-minute rapid response for life-threatening situations',
      'Priority-equipped response units with specialized safety protocols'
    ],
    color: 'bg-grey-100 text-black'
  },
  {
    phase: 'Phase 4',
    title: 'AI & Predictive Optimization',
    description: 'AI-powered Smart Matching Algorithm and predictive analytics',
    icon: Globe,
    status: 'Future',
    features: [
      'AI-powered Smart Matching Algorithm for optimal artisan selection',
      'Predictive analytics to anticipate service demand and optimize availability',
      'Automated resource allocation for peak efficiency and faster response times'
    ],
    color: 'bg-grey-100 text-black'
  },
  {
    phase: 'Phase 5',
    title: 'Nationwide Growth',
    description: 'Preventive maintenance subscriptions and nationwide coverage',
    icon: Zap,
    status: 'Future',
    features: [
      'Preventive maintenance subscriptions with AI-based service scheduling',
      'Nationwide coverage with regional artisan hubs',
      'Job empowerment and skill development programs for artisans'
    ],
    color: 'bg-grey-100 text-black'
  }
]

export default function RoadmapPage() {
  const { openWaitlist } = useWaitlist()

  return (
    <main className="min-h-screen relative overflow-hidden">
      <FloatingBackground />
      <div className="relative z-10">
        <Navbar />
        
        {/* Hero Section */}
        <section className="bg-black text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="mb-6">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Calendar className="w-10 h-10 text-black" />
                </motion.div>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                Our Development Roadmap
              </h1>
              <p className="text-xl sm:text-2xl text-grey-300 max-w-3xl mx-auto mb-8">
                A clear path to revolutionizing artisan services in Nigeria
              </p>
              
              <motion.button
                onClick={openWaitlist}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-black px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center mx-auto"
              >
                <Rocket className="w-5 h-5 mr-2" />
                Join the Waitlist
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* Desktop Timeline */}
        <section className="py-20 bg-white hidden xl:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
                Development Timeline
              </h2>
              <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                Our strategic roadmap for building Nigeria's most reliable artisan marketplace
              </p>
            </motion.div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-grey-200"></div>
              
              {roadmapPhases.map((phase, index) => (
                <motion.div
                  key={phase.phase}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`flex items-center mb-16 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  {/* Content */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-grey-200 hover:shadow-xl transition-shadow duration-300 group">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 ${phase.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                          <phase.icon className="w-6 h-6" />
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-grey-100 text-black">
                          {phase.status}
                        </span>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-black mb-2">{phase.title}</h3>
                      <p className="text-grey-600 mb-4">{phase.description}</p>
                      
                      <div className="space-y-2 mb-4">
                        {phase.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center">
                            <CheckCircle className="w-4 h-4 text-black mr-2 flex-shrink-0" />
                            <span className="text-sm text-grey-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-end">
                        <ArrowRight className="w-4 h-4 text-grey-400" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="w-1/12 flex justify-center">
                    <motion.div
                      className="w-8 h-8 bg-black rounded-full border-4 border-white shadow-lg relative"
                      whileHover={{ scale: 1.2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-black rounded-full"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.5, 1, 0.5]
                        }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                      />
                    </motion.div>
                  </div>
                  
                  {/* Empty Space */}
                  <div className="w-5/12"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mobile/Tablet Timeline */}
        <section className="py-20 bg-white xl:hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
                Development Timeline
              </h2>
              <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                Our strategic roadmap for building Nigeria's most reliable artisan marketplace
              </p>
            </motion.div>

            <div className="space-y-8">
              {roadmapPhases.map((phase, index) => (
                <motion.div
                  key={phase.phase}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Connecting Line */}
                  {index < roadmapPhases.length - 1 && (
                    <div className="absolute left-6 top-16 w-0.5 h-8 bg-grey-200"></div>
                  )}
                  
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-grey-200 hover:shadow-xl transition-shadow duration-300 group">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 ${phase.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                        <phase.icon className="w-6 h-6" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl font-bold text-black">{phase.title}</h3>
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-grey-100 text-black">
                            {phase.status}
                          </span>
                        </div>
                        
                        <p className="text-grey-600 mb-4">{phase.description}</p>
                        
                        <div className="space-y-2 mb-4">
                          {phase.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center">
                              <CheckCircle className="w-4 h-4 text-black mr-2 flex-shrink-0" />
                              <span className="text-sm text-grey-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-end">
                          <ArrowRight className="w-4 h-4 text-grey-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-black text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Be Part of Our Journey
              </h2>
              <p className="text-xl text-grey-300 mb-8 max-w-2xl mx-auto">
                Join our waitlist to be among the first to experience each phase of our development as we revolutionize artisan services in Nigeria.
              </p>
              
              <motion.button
                onClick={openWaitlist}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-black px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center mx-auto"
              >
                <Rocket className="w-5 h-5 mr-2" />
                Join the Waitlist
              </motion.button>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}
