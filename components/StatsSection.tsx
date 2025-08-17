'use client'

import { motion } from 'framer-motion'
import { Users, Star, Clock, Award } from 'lucide-react'
import { useWaitlist } from '@/contexts/WaitlistContext'

const stats = [
  {
    icon: Users,
    number: '500+',
    label: 'Artisans on Waitlist',
    description: 'Skilled professionals ready to join'
  },
  {
    icon: Clock,
    number: '15 min',
    label: 'Target Response Time',
    description: 'Our commitment to speed'
  },
  {
    icon: Award,
    number: 'Coming Soon',
    label: 'Services to Launch',
    description: 'Join the waitlist for early access'
  }
]

export default function StatsSection() {
  const { openWaitlist } = useWaitlist()
  
  return (
         <section className="bg-black text-white py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
                     className="text-center mb-8 sm:mb-12 lg:mb-16"
        >
                     <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
             Building Trust, One Artisan at a Time
           </h2>
           <p className="text-base sm:text-lg lg:text-xl text-grey-300 max-w-3xl mx-auto">
            We're carefully building a community of verified artisans and satisfied customers. Join the waitlist to be part of Nigeria's most reliable artisan marketplace.
          </p>
        </motion.div>

                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="relative">
                <div className="w-20 h-20 bg-grey-800 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -inset-2 bg-gradient-to-r from-transparent via-grey-800 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full -z-10" />
              </div>
              
              <motion.div
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                viewport={{ once: true }}
                className="mb-2"
              >
                <span className="text-4xl font-bold text-white">{stat.number}</span>
              </motion.div>
              
              <h3 className="text-lg font-semibold text-white mb-2">{stat.label}</h3>
              <p className="text-grey-300 text-sm">{stat.description}</p>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  )
}
