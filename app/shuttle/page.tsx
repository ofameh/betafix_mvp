'use client'

import { motion } from 'framer-motion'
import { Bus, MapPin, Clock, Users, Shield, Star, ArrowRight, Phone } from 'lucide-react'
import { useWaitlist } from '@/contexts/WaitlistContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingBackground from '@/components/FloatingBackground'

const shuttleFeatures = [
  {
    icon: MapPin,
    title: 'Strategic Routes',
    description: 'Covering high-demand areas where customers frequently need urgent artisan services.'
  },
  {
    icon: Clock,
    title: 'Urgent Response',
    description: 'Dedicated transport that eliminates commute delays, ensuring artisans arrive when customers need them most.'
  },
  {
    icon: Users,
    title: 'Artisan-Only Service',
    description: 'Exclusively for vetted BetaFix artisans, ensuring professional and reliable service delivery.'
  },
  {
    icon: Shield,
    title: 'Cost-Effective',
    description: 'Eliminates transportation costs that often prevent artisans from accepting urgent jobs.'
  },
  {
    icon: Star,
    title: 'Professional Transport',
    description: 'Clean, reliable vehicles that maintain the professional image BetaFix customers expect.'
  },
  {
    icon: Phone,
    title: 'Seamless Integration',
    description: 'Integrated with the BetaFix app for instant booking when urgent jobs are assigned.'
  }
]

const routeCategories = [
  {
    title: 'Lagos Routes',
    routes: [
      'Victoria Island ↔ Ikeja',
      'Lekki ↔ Surulere',
      'Ikoyi ↔ Yaba',
      'Oshodi ↔ Ajah',
      'Ikorodu ↔ Victoria Island'
    ]
  },
  {
    title: 'Abuja Routes',
    routes: [
      'Wuse ↔ Gwarinpa',
      'Maitama ↔ Jabi',
      'Asokoro ↔ Utako',
      'Kubwa ↔ Central Business District',
      'Gwagwalada ↔ Airport Road'
    ]
  }
]

export default function ShuttlePage() {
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
                  <Bus className="w-10 h-10 text-black" />
                </motion.div>
              </div>
              
                             <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                 BetaFix Shuttle
               </h1>
               <p className="text-xl sm:text-2xl text-grey-300 max-w-3xl mx-auto mb-8">
                 Dedicated transport for artisans to eliminate commute barriers and ensure urgent response
               </p>
              
              <motion.button
                onClick={openWaitlist}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-black px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center mx-auto"
              >
                <Bus className="w-5 h-5 mr-2" />
                Join the Waitlist
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* What is BetaFix Shuttle Section */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
                             <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
                 What is BetaFix Shuttle?
               </h2>
               <p className="text-xl text-grey-600 leading-relaxed">
                 BetaFix Shuttle is our dedicated transport solution exclusively for vetted artisans. We understand that transportation costs and commute time are major barriers that prevent artisans from responding urgently to customer needs. Our shuttle service eliminates these obstacles, ensuring artisans can reach customers quickly and cost-effectively, while maintaining the professional standards that BetaFix customers expect.
               </p>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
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
                 Why Choose BetaFix Shuttle?
               </h2>
               <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                 Solving the transportation challenges that prevent artisans from delivering urgent service
               </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {shuttleFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-grey-200 hover:shadow-xl transition-shadow duration-300 group"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-grey-100 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="w-6 h-6 text-black" />
                    </div>
                    <h3 className="text-xl font-bold text-black">{feature.title}</h3>
                  </div>
                  <p className="text-grey-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Route Network Section */}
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
                 Our Route Network
               </h2>
               <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                 Strategic routes connecting artisans to high-demand customer areas
               </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {routeCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, x: categoryIndex === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-grey-50 rounded-2xl p-8"
                >
                  <h3 className="text-2xl font-bold text-black mb-6 flex items-center">
                    <MapPin className="w-6 h-6 mr-3" />
                    {category.title}
                  </h3>
                  <div className="space-y-4">
                    {category.routes.map((route, routeIndex) => (
                      <motion.div
                        key={route}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: routeIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-3"
                      >
                        <div className="w-3 h-3 bg-black rounded-full flex-shrink-0"></div>
                        <span className="text-grey-700 font-medium">{route}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 bg-grey-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
                             <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
                 How It Works
               </h2>
               <p className="text-xl text-grey-600">
                 Seamless integration with the BetaFix artisan workflow
               </p>
            </motion.div>

            <div className="space-y-8">
                             {[
                 {
                   step: '1',
                   title: 'Job Assignment',
                   description: 'When an urgent job is assigned through the BetaFix app, transport is automatically arranged.'
                 },
                 {
                   step: '2',
                   title: 'Instant Transport',
                   description: 'Shuttle service is immediately booked and dispatched to pick up the artisan from their location.'
                 },
                 {
                   step: '3',
                   title: 'Quick Transit',
                   description: 'Artisan travels directly to the customer location via the most efficient route.'
                 },
                 {
                   step: '4',
                   title: 'Professional Arrival',
                   description: 'Artisan arrives promptly and professionally, ready to deliver quality service.'
                 }
               ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-6"
                >
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-lg">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
                    <p className="text-grey-600 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-black text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
                             <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                 Benefits for Artisans
               </h2>
               <p className="text-xl text-grey-300 max-w-3xl mx-auto">
                 How BetaFix Shuttle solves the transportation challenges that limit artisan success
               </p>
            </motion.div>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               {/* Eliminate Barriers */}
               <motion.div
                 initial={{ opacity: 0, x: -30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 transition={{ duration: 0.6 }}
                 viewport={{ once: true }}
                 className="bg-grey-900 rounded-2xl p-8"
               >
                 <h3 className="text-2xl font-bold mb-6 flex items-center">
                   <Users className="w-6 h-6 mr-3" />
                   Eliminate Barriers
                 </h3>
                 <ul className="space-y-4 text-grey-300">
                   <li className="flex items-start space-x-3">
                     <ArrowRight className="w-5 h-5 mt-0.5 flex-shrink-0" />
                     <span>No more transportation cost concerns</span>
                   </li>
                   <li className="flex items-start space-x-3">
                     <ArrowRight className="w-5 h-5 mt-0.5 flex-shrink-0" />
                     <span>Eliminate commute time excuses</span>
                   </li>
                   <li className="flex items-start space-x-3">
                     <ArrowRight className="w-5 h-5 mt-0.5 flex-shrink-0" />
                     <span>Remove distance limitations</span>
                   </li>
                   <li className="flex items-start space-x-3">
                     <ArrowRight className="w-5 h-5 mt-0.5 flex-shrink-0" />
                     <span>Professional transport provided</span>
                   </li>
                 </ul>
               </motion.div>

               {/* Increase Opportunities */}
               <motion.div
                 initial={{ opacity: 0, x: 30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 transition={{ duration: 0.6 }}
                 viewport={{ once: true }}
                 className="bg-grey-900 rounded-2xl p-8"
               >
                 <h3 className="text-2xl font-bold mb-6 flex items-center">
                   <Shield className="w-6 h-6 mr-3" />
                   Increase Opportunities
                 </h3>
                 <ul className="space-y-4 text-grey-300">
                   <li className="flex items-start space-x-3">
                     <ArrowRight className="w-5 h-5 mt-0.5 flex-shrink-0" />
                     <span>Accept more urgent jobs confidently</span>
                   </li>
                   <li className="flex items-start space-x-3">
                     <ArrowRight className="w-5 h-5 mt-0.5 flex-shrink-0" />
                     <span>Expand service area coverage</span>
                   </li>
                   <li className="flex items-start space-x-3">
                     <ArrowRight className="w-5 h-5 mt-0.5 flex-shrink-0" />
                     <span>Improve customer satisfaction ratings</span>
                   </li>
                   <li className="flex items-start space-x-3">
                     <ArrowRight className="w-5 h-5 mt-0.5 flex-shrink-0" />
                     <span>Increase daily earnings potential</span>
                   </li>
                 </ul>
               </motion.div>
             </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
                             <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6">
                 Ready to Eliminate Transportation Barriers?
               </h2>
               <p className="text-xl text-grey-600 mb-8 max-w-2xl mx-auto">
                 Join our waitlist to be among the first artisans to experience hassle-free transportation that enables urgent response and increased opportunities.
               </p>
              
              <motion.button
                onClick={openWaitlist}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-black text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center mx-auto"
              >
                <Bus className="w-5 h-5 mr-2" />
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
