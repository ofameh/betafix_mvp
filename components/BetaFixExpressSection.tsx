'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, Phone, Clock, Shield, Zap, Users } from 'lucide-react'
import { useWaitlist } from '@/contexts/WaitlistContext'

const expressFeatures = [
  {
    icon: Clock,
    title: '5-Minute Response',
    description: 'Critical situations demand immediate attention. Our emergency team responds within 5 minutes.'
  },
  {
    icon: Phone,
    title: '24/7 Hotline',
    description: 'Round-the-clock emergency support. Call anytime, day or night for urgent assistance.'
  },
  {
    icon: Shield,
    title: 'Verified Emergency Team',
    description: 'Specially trained professionals for life-threatening situations and critical repairs.'
  },
  {
    icon: Zap,
    title: 'Priority Dispatch',
    description: 'Emergency requests automatically get highest priority and immediate artisan dispatch.'
  },
  {
    icon: Users,
    title: 'Dedicated Support',
    description: 'Direct line to emergency coordinators who understand the urgency of your situation.'
  },
  {
    icon: AlertTriangle,
    title: 'Life-Safety Focus',
    description: 'Specialized protocols for gas leaks, electrical emergencies, and structural issues.'
  }
]

export default function BetaFixExpressSection() {
  const { openWaitlist } = useWaitlist()
  
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center bg-black text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <AlertTriangle className="w-4 h-4 mr-2" />
            EMERGENCY SERVICE
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-4">
            BetaFix Express
          </h2>
          <p className="text-xl text-grey-600 max-w-3xl mx-auto">
            For emergencies and life-threatening situations. When every second counts, 
            BetaFix Express delivers immediate, professional assistance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {expressFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-grey-50 rounded-2xl p-8 h-full hover:shadow-lg transition-all duration-300 group-hover:-translate-y-2 border border-grey-200">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-r from-transparent via-grey-200 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl -z-10" />
                </div>
                
                <h3 className="text-xl font-semibold text-black mb-3">{feature.title}</h3>
                <p className="text-grey-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-black">Emergency Hotline</h3>
            <p className="text-lg text-grey-600 leading-relaxed">
              For life-threatening situations, critical repairs, or urgent assistance. 
              Our dedicated emergency team is available 24/7 with specialized protocols 
              for the most urgent situations.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-black rounded-full"></div>
                <span className="text-grey-700">Response within 5 minutes</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-black rounded-full"></div>
                <span className="text-grey-700">Verified emergency professionals</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-black rounded-full"></div>
                <span className="text-grey-700">Specialized life-safety protocols</span>
              </div>
            </div>
                                   <div className="flex flex-col sm:flex-row gap-4 pt-4">
                         <motion.button
                           onClick={openWaitlist}
                           whileHover={{ scale: 1.02 }}
                           whileTap={{ scale: 0.98 }}
                           className="bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-grey-800 transition-colors flex items-center justify-center"
                         >
                           <Phone className="w-5 h-5 mr-2" />
                           Join Emergency Waitlist
                         </motion.button>
                         <button className="border border-black text-black px-8 py-4 rounded-lg font-semibold hover:bg-black hover:text-white transition-colors">
                           Learn More
                         </button>
                       </div>
          </div>

          <div className="relative">
            <div className="bg-grey-50 rounded-2xl p-8 border border-grey-200">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto">
                  <Phone className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-xl font-bold text-black">24/7 Emergency Line</h4>
                <p className="text-grey-600">Available for critical situations</p>
                <div className="pt-4">
                  <div className="text-2xl font-bold text-black">0800-BETAFIX</div>
                  <div className="text-sm text-grey-500">Emergency Hotline</div>
                </div>
              </div>
            </div>
            
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 w-12 h-12 bg-black rounded-full flex items-center justify-center"
            >
              <span className="text-white font-bold text-sm">⚡</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
