'use client'

import { motion } from 'framer-motion'
import { Clock, Shield, Star, DollarSign } from 'lucide-react'

const features = [
  {
    icon: Clock,
    title: 'Urgency',
    description: 'Get service within 15 minutes. Our artisans are strategically located across your city for lightning-fast response times.',
    color: 'bg-grey-800 text-white'
  },
  {
    icon: Shield,
    title: 'Safety',
    description: 'All artisans are verified, insured, and background-checked. Your safety and security are our top priorities.',
    color: 'bg-grey-800 text-white'
  },
  {
    icon: Star,
    title: 'Reliability',
    description: 'Quality guaranteed. Our artisans are skilled professionals with proven track records and customer satisfaction.',
    color: 'bg-grey-800 text-white'
  }
]

export default function FeaturesSection() {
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
             Why Choose BetaFix?
           </h2>
           <p className="text-base sm:text-lg lg:text-xl text-grey-300 max-w-3xl mx-auto">
            We're revolutionizing artisan services by addressing the core challenges that customers face every day.
          </p>
        </motion.div>

                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
              whileHover={{ y: -3 }}
            >
              <div className="relative mb-6">
                <motion.div 
                  className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 relative`}
                  whileHover={{ 
                    rotate: [0, -3, 3, 0],
                    scale: 1.1
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <feature.icon className="w-8 h-8" />
                  
                  {/* Floating particles */}
                  <motion.div
                    className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full"
                    animate={{ 
                      y: [-2, 2, -2],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  />
                  <motion.div
                    className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-white rounded-full"
                    animate={{ 
                      y: [2, -2, 2],
                      opacity: [0.3, 0.8, 0.3]
                    }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.4 }}
                  />
                </motion.div>
                <motion.div 
                  className="absolute -inset-2 bg-gradient-to-r from-transparent via-grey-800 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl -z-10"
                  animate={{ 
                    scale: [1, 1.05, 1],
                    opacity: [0, 0.2, 0]
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.3 }}
                />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-grey-300 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
