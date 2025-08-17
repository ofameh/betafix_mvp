'use client'

import { motion } from 'framer-motion'
import { Smartphone, MapPin, Shield, Zap, Users, TrendingUp } from 'lucide-react'
import { useWaitlist } from '@/contexts/WaitlistContext'

const techFeatures = [
  {
    icon: Smartphone,
    title: 'Smart Matching Algorithm',
    description: 'AI-powered matching that connects you with the perfect artisan based on location, skills, availability, and customer ratings.',
    color: 'bg-grey-100 text-black'
  },
  {
    icon: MapPin,
    title: 'Real-Time GPS Tracking',
    description: 'Track your artisan\'s location in real-time. Know exactly when they\'ll arrive and follow their journey to your doorstep.',
    color: 'bg-grey-100 text-black'
  },
  {
    icon: Shield,
    title: 'Verified Professional Network',
    description: 'Rigorous verification process including background checks, skill assessments, and insurance coverage for all artisans.',
    color: 'bg-grey-100 text-black'
  },
  {
    icon: Zap,
    title: 'Instant Booking & Payment',
    description: 'Book services instantly with secure, transparent pricing. Pay only after work completion with multiple payment options.',
    color: 'bg-grey-100 text-black'
  },
  {
    icon: Users,
    title: 'Community Rating System',
    description: 'Transparent rating and review system that helps you choose the best artisans and maintains quality standards.',
    color: 'bg-grey-100 text-black'
  },
  {
    icon: TrendingUp,
    title: 'Predictive Analytics',
    description: 'Advanced analytics that predict service needs, optimize artisan availability, and ensure faster response times.',
    color: 'bg-grey-100 text-black'
  }
]

export default function TechnologySection() {
  const { openWaitlist } = useWaitlist()
  
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            The Technology Behind BetaFix
          </h2>
          <p className="text-xl text-grey-300 max-w-3xl mx-auto">
            We're leveraging cutting-edge technology to revolutionize how you connect with skilled artisans.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <motion.div 
                className="bg-grey-900 rounded-2xl p-8 h-full hover:bg-grey-800 transition-all duration-300 group-hover:-translate-y-2 border border-grey-800 relative overflow-hidden"
                whileHover={{ y: -5 }}
              >
                {/* Background tech pattern */}
                <motion.div
                  className="absolute top-0 right-0 w-20 h-20 opacity-5"
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 10, repeat: Infinity, delay: index * 0.5 }}
                >
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="white" strokeWidth="1" strokeDasharray="5,5"/>
                  </svg>
                </motion.div>
                
                <motion.div 
                  className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 relative`}
                  whileHover={{ 
                    rotate: [0, -3, 3, 0],
                    scale: 1.1
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <feature.icon className="w-8 h-8" />
                  
                  {/* Tech glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-white rounded-2xl opacity-0"
                    animate={{ 
                      opacity: [0, 0.1, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  />
                  
                  {/* Floating tech dots */}
                  <motion.div
                    className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full"
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.3 }}
                  />
                </motion.div>
                
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-grey-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-grey-900 to-grey-800 rounded-2xl p-8 border border-grey-700">
            <h3 className="text-2xl font-bold mb-4">Coming Soon</h3>
            <p className="text-grey-300 mb-6 max-w-2xl mx-auto">
              We're constantly innovating. Stay tuned for AI-powered service recommendations, 
              voice-activated booking, and blockchain-based verification systems.
            </p>
            <button 
              onClick={openWaitlist}
              className="bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-grey-100 transition-colors"
            >
              Join the Waitlist
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
