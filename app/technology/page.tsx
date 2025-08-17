'use client'

import { motion } from 'framer-motion'
import { Smartphone, MapPin, Shield, Users, Zap, Database, Wifi, Cpu } from 'lucide-react'
import { useWaitlist } from '@/contexts/WaitlistContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingBackground from '@/components/FloatingBackground'

const techFeatures = [
  {
    icon: Smartphone,
    title: 'Smart Matching',
    description: 'AI-powered algorithm matches you with the best artisan for your specific needs',
    color: 'bg-grey-100 text-black'
  },
  {
    icon: MapPin,
    title: 'GPS Tracking',
    description: 'Real-time location tracking ensures you know exactly when your artisan will arrive',
    color: 'bg-grey-100 text-black'
  },
  {
    icon: Shield,
    title: 'Verified Network',
    description: 'All artisans undergo thorough background checks and skill verification',
    color: 'bg-grey-100 text-black'
  },
  {
    icon: Users,
    title: 'Community Reviews',
    description: 'Transparent rating system helps you choose the most reliable artisans',
    color: 'bg-grey-100 text-black'
  },
  {
    icon: Zap,
    title: 'Instant Booking',
    description: 'Book services in seconds with our streamlined mobile-first platform',
    color: 'bg-grey-100 text-black'
  },
  {
    icon: Database,
    title: 'Secure Payments',
    description: 'End-to-end encrypted payment processing for your peace of mind',
    color: 'bg-grey-100 text-black'
  }
]

const comingSoonFeatures = [
  {
    title: 'Voice Commands',
    description: 'Book services using natural voice commands',
    icon: '🎤',
    status: 'In Development'
  },
  {
    title: 'AR Service Preview',
    description: 'See how your space will look after the service',
    icon: '👁',
    status: 'Planned'
  },
  {
    title: 'Smart Scheduling',
    description: 'AI-powered scheduling optimization for minimal disruption',
    icon: '📅',
    status: 'In Development'
  },
  {
    title: 'IoT Integration',
    description: 'Connect with smart home devices for automated service requests',
    icon: '🏠',
    status: 'Planned'
  },
  {
    title: 'Advanced Analytics',
    description: 'Comprehensive insights and performance tracking',
    icon: '📊',
    status: 'Future'
  },
  {
    title: 'Blockchain Verification',
    description: 'Immutable service records and payment history',
    icon: '🔗',
    status: 'Planned'
  }
]

const techStack = [
  {
    category: 'Frontend',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion']
  },
  {
    category: 'Backend',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'AWS']
  },
  {
    category: 'Mobile',
    technologies: ['React Native', 'Expo', 'Push Notifications', 'GPS Services']
  },
  {
    category: 'AI/ML',
    technologies: ['TensorFlow', 'Natural Language Processing', 'Computer Vision', 'Predictive Analytics']
  }
]

export default function TechnologyPage() {
  const { openWaitlist } = useWaitlist()

  return (
    <main className="min-h-screen relative overflow-hidden">
      <FloatingBackground />
      <div className="relative z-10">
        <Navbar />
        
        {/* Hero Section */}
        <section className="bg-grey-900 text-white py-20">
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
                    rotate: [0, 360]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                                     className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6"
                >
                                     <Cpu className="w-10 h-10 text-black" />
                </motion.div>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                The Technology Behind BetaFix
              </h1>
              <p className="text-xl sm:text-2xl text-grey-300 max-w-3xl mx-auto mb-8">
                Cutting-edge technology powering Nigeria's most reliable artisan marketplace
              </p>
              
              <motion.button
                onClick={openWaitlist}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-black px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center mx-auto"
              >
                <Zap className="w-5 h-5 mr-2" />
                Join the Waitlist
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* Core Technology Features */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
                Core Technology Features
              </h2>
              <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                Our platform combines the latest technologies to deliver exceptional service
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

                    <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                    <p className="text-grey-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Coming Soon Features */}
        <section className="py-20 bg-grey-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
                Coming Soon
              </h2>
              <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                Exciting new features we're developing to revolutionize artisan services
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {comingSoonFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 group"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{feature.icon}</div>
                                         <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                       feature.status === 'In Development' ? 'bg-grey-100 text-black' :
                       feature.status === 'Planned' ? 'bg-grey-100 text-black' :
                       'bg-grey-100 text-black'
                     }`}>
                      {feature.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-black mb-3">{feature.title}</h3>
                  <p className="text-grey-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
                Our Tech Stack
              </h2>
              <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                Built with modern, scalable technologies for reliability and performance
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {techStack.map((stack, index) => (
                <motion.div
                  key={stack.category}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <h3 className="text-xl font-semibold text-black mb-6">{stack.category}</h3>
                  <div className="space-y-3">
                    {stack.technologies.map((tech, techIndex) => (
                      <motion.div
                        key={tech}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 + techIndex * 0.05 }}
                        viewport={{ once: true }}
                        className="bg-grey-100 rounded-lg px-4 py-2 text-sm font-medium text-grey-700 hover:bg-grey-200 transition-colors"
                      >
                        {tech}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-grey-900 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Experience the Future of Artisan Services
              </h2>
              <p className="text-xl text-grey-300 mb-8 max-w-2xl mx-auto">
                Join our waitlist to be among the first to experience our cutting-edge technology when we launch.
              </p>
              
              <motion.button
                onClick={openWaitlist}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-black px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center mx-auto"
              >
                <Zap className="w-5 h-5 mr-2" />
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
