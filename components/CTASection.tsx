'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { useWaitlist } from '@/contexts/WaitlistContext'

const benefits = [
  'Get service within 15 minutes',
  'Verified and insured artisans',
  'Transparent pricing',
  '24/7 customer support',
  'Money-back guarantee',
  'No hidden fees'
]

export default function CTASection() {
  const { openWaitlist } = useWaitlist()
  
  return (
         <section className="bg-black text-white py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
                         <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
               Ready to Experience the Difference?
             </h2>
             <p className="text-base sm:text-lg md:text-xl text-grey-300 mb-8 leading-relaxed">
               Join thousands of satisfied customers who have discovered the convenience and reliability of BetaFix.
             </p>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3"
                >
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-grey-300">{benefit}</span>
                </motion.div>
              ))}
            </div>

                                   <div className="flex flex-col sm:flex-row gap-4">
                                                   <motion.button
                            onClick={openWaitlist}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-grey-100 transition-colors flex items-center justify-center relative overflow-hidden group"
                          >
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20"
                              animate={{ x: ['-100%', '100%'] }}
                              transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 2 }}
                            />
                            <span className="relative z-10">Join the Waitlist</span>
                            <motion.div
                              className="relative z-10 ml-2"
                              animate={{ x: [0, 3, 0] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                            >
                              <ArrowRight className="w-5 h-5" />
                            </motion.div>
                          </motion.button>
                         <motion.a 
                           href="/litepaper.pdf"
                           download
                           className="border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors relative overflow-hidden group inline-flex items-center justify-center"
                           whileHover={{ scale: 1.02 }}
                           whileTap={{ scale: 0.98 }}
                         >
                           <motion.div
                             className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                           />
                           <span className="relative z-10 group-hover:text-black">Download Litepaper</span>
                         </motion.a>
                       </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-grey-900 rounded-2xl p-4 sm:p-6 md:p-8 border border-grey-800">
              <h3 className="text-xl sm:text-2xl font-bold mb-6">Download Our App</h3>
              
              <div className="p-4 bg-grey-800 rounded-lg">
                <p className="text-sm text-grey-300 mb-4">
                  <strong>Pro Tip:</strong> Download our mobile app for even faster booking and real-time tracking.
                </p>
                
                <div className="flex flex-col gap-3">
                  <div className="relative group">
                    <button className="w-full bg-black text-white px-4 py-3 rounded-lg font-medium flex items-center justify-center hover:bg-grey-800 transition-colors border border-grey-700">
                      <div className="flex items-center">
                        {/* Google Play Logo */}
                        <div className="w-6 h-6 mr-3 flex items-center justify-center">
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                          </svg>
                        </div>
                        <div className="text-left">
                          <div className="text-xs text-grey-300 uppercase tracking-wide">GET IT ON</div>
                          <div className="text-sm font-semibold">Google Play</div>
                        </div>
                      </div>
                    </button>
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-grey-700 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                      Coming Soon
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-grey-700"></div>
                    </div>
                  </div>
                  
                  <div className="relative group">
                    <button className="w-full bg-black text-white px-4 py-3 rounded-lg font-medium flex items-center justify-center hover:bg-grey-800 transition-colors border border-grey-700">
                      <div className="flex items-center">
                        {/* Apple Logo */}
                        <div className="w-6 h-6 mr-3 flex items-center justify-center">
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                          </svg>
                        </div>
                        <div className="text-left">
                          <div className="text-xs text-grey-300 uppercase tracking-wide">Download on the</div>
                          <div className="text-sm font-semibold">App Store</div>
                        </div>
                      </div>
                    </button>
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-grey-700 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                      Coming Soon
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-grey-700"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 w-16 h-16 bg-white rounded-full flex items-center justify-center"
            >
              <span className="text-black font-bold">⚡</span>
            </motion.div>
            
            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 w-12 h-12 bg-grey-700 rounded-full flex items-center justify-center"
            >
              <span className="text-white font-bold">✓</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
