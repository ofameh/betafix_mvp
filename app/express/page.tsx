'use client'

import { motion } from 'framer-motion'
import { Phone, Clock, Shield, MapPin, Users, Star, CheckCircle } from 'lucide-react'
import { useWaitlist } from '@/contexts/WaitlistContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingBackground from '@/components/FloatingBackground'
import Logo from '@/components/Logo'

const emergencyFeatures = [
  {
    icon: Clock,
    title: '5-Minute Response',
    description: 'Emergency response within 5 minutes of your call',
    color: 'bg-grey-100 text-black'
  },
  {
    icon: Shield,
    title: 'Verified Team',
    description: 'All emergency responders are background-checked and certified',
    color: 'bg-grey-100 text-black'
  },
  {
    icon: MapPin,
    title: 'GPS Tracking',
    description: 'Real-time tracking of emergency responders en route',
    color: 'bg-grey-100 text-black'
  },
  {
    icon: Users,
    title: '24/7 Hotline',
    description: 'Round-the-clock emergency support and dispatch',
    color: 'bg-grey-100 text-black'
  }
]

const emergencyServices = [
  {
    title: 'Gas Leaks',
    description: 'Immediate response to gas leak emergencies',
    icon: '⚡',
    priority: 'Critical'
  },
  {
    title: 'Electrical Fires',
    description: 'Emergency electrical repairs and fire prevention',
    icon: '⚡',
    priority: 'Critical'
  },
  {
    title: 'Burst Pipes',
    description: 'Emergency plumbing repairs to prevent water damage',
    icon: '💧',
    priority: 'High'
  },
  {
    title: 'Lockouts',
    description: 'Emergency locksmith services for home and vehicle',
    icon: '🔒',
    priority: 'Medium'
  },
  {
    title: 'Medical Equipment',
    description: 'Emergency repairs for medical devices and equipment',
    icon: '🏥',
    priority: 'Critical'
  },
  {
    title: 'Security Systems',
    description: 'Emergency security system repairs and maintenance',
    icon: '🛡',
    priority: 'High'
  }
]

export default function ExpressPage() {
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
                    <Logo size="lg" />
                  </motion.div>
               </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                BetaFix Express
              </h1>
                             <p className="text-xl sm:text-2xl text-grey-300 max-w-3xl mx-auto mb-8">
                 Emergency services for life-threatening situations. 
                 <span className="text-white font-semibold"> 5-minute response guaranteed.</span>
               </p>
              
                             <motion.button
                 onClick={openWaitlist}
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 className="bg-white text-black px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center mx-auto"
               >
                 <Phone className="w-5 h-5 mr-2" />
                 Join Emergency Waitlist
               </motion.button>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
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
                Why Choose BetaFix Express?
              </h2>
              <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                When every second counts, trust our emergency response team
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {emergencyFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center group"
                  whileHover={{ y: -5 }}
                >
                  <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-8 h-8" />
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

        {/* Emergency Services */}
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
                Emergency Services
              </h2>
              <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                Professional emergency response for critical situations
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {emergencyServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 group"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{service.icon}</div>
                                         <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                       service.priority === 'Critical' ? 'bg-grey-100 text-black' :
                       service.priority === 'High' ? 'bg-grey-100 text-black' :
                       'bg-grey-100 text-black'
                     }`}>
                      {service.priority}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-black mb-3">{service.title}</h3>
                  <p className="text-grey-600 leading-relaxed">
                    {service.description}
                  </p>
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
                Ready for Emergency Response?
              </h2>
              <p className="text-xl text-grey-300 mb-8 max-w-2xl mx-auto">
                Join our emergency waitlist and be among the first to access our 24/7 emergency services when we launch.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                 <motion.button
                   onClick={openWaitlist}
                   whileHover={{ scale: 1.05 }}
                   whileTap={{ scale: 0.95 }}
                   className="bg-white text-black px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center"
                 >
                   <Phone className="w-5 h-5 mr-2" />
                   Join Emergency Waitlist
                 </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-black px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center"
                >
                  <Clock className="w-5 h-5 mr-2" />
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}
