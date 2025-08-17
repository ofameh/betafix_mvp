'use client'

import { motion } from 'framer-motion'
import { Users, Target, Zap, Heart, Shield, Globe, ArrowRight } from 'lucide-react'
import { useWaitlist } from '@/contexts/WaitlistContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingBackground from '@/components/FloatingBackground'
import Logo from '@/components/Logo'

const values = [
  {
    icon: Shield,
    title: 'Trust First',
    description: 'Every artisan is vetted, trained and monitored for quality and reliability.'
  },
  {
    icon: Zap,
    title: 'Urgency Matters',
    description: 'From gas leaks to locked doors, BetaFix is there when no one else is.'
  },
  {
    icon: Users,
    title: 'Empowerment',
    description: 'We do not just connect artisans to jobs, we invest in their growth, tools and mobility.'
  },
  {
    icon: Target,
    title: 'Innovation with Purpose',
    description: 'Technology is not just about apps, it is about solving real local problems.'
  },
  {
    icon: Heart,
    title: 'Community Impact',
    description: 'Every job completed contributes to building safer, stronger neighborhoods.'
  },
  {
    icon: Globe,
    title: 'Local Expertise',
    description: 'We understand Nigerian homes, culture, and challenges because we live them too.'
  }
]

const futureVision = [
  'A homeowner never has to panic about who to call in an emergency.',
  'An artisan no longer struggles with access to fair pay or reliable customers.',
  'BetaFix buses run on popular routes, carrying empowered artisans with dignity to communities in need.',
  'Trust, speed and professionalism redefine what it means to "get a fix."'
]

export default function AboutPage() {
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
                 About Us
               </h1>
              <p className="text-xl sm:text-2xl text-grey-300 max-w-3xl mx-auto mb-8">
                Building Nigeria's most trusted platform for artisans and customers
              </p>
              
              <motion.button
                onClick={openWaitlist}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-black px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center mx-auto"
              >
                <Users className="w-5 h-5 mr-2" />
                Join the Waitlist
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* Who We Are Section */}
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
                Who We Are
              </h2>
              <p className="text-xl text-grey-600 leading-relaxed">
                BetaFix is a Nigerian-born platform built to connect everyday people with reliable, vetted artisans such as electricians, plumbers, mechanics and more. We exist because finding trustworthy help in urgent moments should not be complicated, unsafe or a gamble. With BetaFix, you can request an artisan in minutes and get the fix you need with peace of mind.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section className="py-20 bg-grey-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Vision */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-grey-200"
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-grey-100 rounded-xl flex items-center justify-center mr-4">
                    <Target className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="text-2xl font-bold text-black">Our Vision</h3>
                </div>
                <p className="text-grey-600 leading-relaxed">
                  To become Nigeria's most trusted homegrown platform for artisans, the go-to hotline when things go wrong, and a driver of dignity, empowerment and opportunity for skilled workers across Africa.
                </p>
              </motion.div>

              {/* Mission */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-grey-200"
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-grey-100 rounded-xl flex items-center justify-center mr-4">
                    <Zap className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="text-2xl font-bold text-black">Our Mission</h3>
                </div>
                <div className="space-y-4 text-grey-600 leading-relaxed">
                  <p>• To provide customers with fast, reliable and safe access to skilled artisans.</p>
                  <p>• To empower artisans with steady jobs, training and financial support, lifting them from handicaps into self-sufficiency.</p>
                  <p>• To build the infrastructure, both digital and physical (such as BetaFix Express and transport buses), that makes artisan services accessible even in emergencies.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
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
                Our Values
              </h2>
              <p className="text-xl text-grey-600 max-w-3xl mx-auto">
                The principles that guide everything we do
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-grey-50 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300 group"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-grey-100 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                      <value.icon className="w-6 h-6 text-black" />
                    </div>
                    <h3 className="text-xl font-bold text-black">{value.title}</h3>
                  </div>
                  <p className="text-grey-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why We Exist Section */}
        <section className="py-20 bg-black text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Why We Exist
              </h2>
              <p className="text-xl text-grey-300 leading-relaxed mb-8">
                In Nigeria, there is no single hotline for emergencies, no quick number to call when you are locked outside or your gas pipe bursts. BetaFix is building that missing link: a safety net powered by technology, trust and local expertise.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Future Vision Section */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
                The Future We See
              </h2>
              <p className="text-xl text-grey-600 mb-8">
                We see a Nigeria where:
              </p>
            </motion.div>

            <div className="space-y-6">
              {futureVision.map((vision, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-8 h-8 bg-grey-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <ArrowRight className="w-4 h-4 text-black" />
                  </div>
                  <p className="text-lg text-grey-700 leading-relaxed">
                    {vision}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-grey-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6">
                Be Part of Our Story
              </h2>
              <p className="text-xl text-grey-600 mb-8 max-w-2xl mx-auto">
                Join our waitlist to be among the first to experience the future of artisan services in Nigeria.
              </p>
              
              <motion.button
                onClick={openWaitlist}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-black text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center mx-auto"
              >
                <Users className="w-5 h-5 mr-2" />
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
