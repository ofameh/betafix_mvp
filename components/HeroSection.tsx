'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, ChevronDown, Calendar, Clock } from 'lucide-react'
import { useWaitlist } from '@/contexts/WaitlistContext'
import Logo from './Logo'

const services = [
  'Plumber',
  'Electrician', 
  'Mechanic',
  'Carpenter',
  'Painter',
  'Cleaner',
  'AC Technician',
  'Welder'
]

const artisanImages = [
  {
    id: 1,
    title: 'Professional Mechanic',
    description: 'Expert car diagnostics and repairs',
    image: '/images/mechanic.jpeg',
    alt: 'Professional mechanic service'
  },
  {
    id: 2,
    title: 'Skilled Electrician',
    description: 'Safe electrical installations and repairs',
    image: '/images/electrician.jpeg',
    alt: 'Professional electrician service'
  },
  {
    id: 3,
    title: 'Expert Welder',
    description: 'Precision metalwork and fabrication',
    image: '/images/welder.jpeg',
    alt: 'Professional welding service'
  },
  {
    id: 4,
    title: 'Creative Hairdresser',
    description: 'Professional styling and care',
    image: '/images/hairdresser.jpeg',
    alt: 'Professional hairdressing service'
  },
  {
    id: 5,
    title: 'Master Carpenter',
    description: 'Quality woodwork and repairs',
    image: '/images/carpenter.jpeg',
    alt: 'Professional carpentry service'
  }
]

export default function HeroSection() {
  const { openWaitlist } = useWaitlist()
  const [selectedService, setSelectedService] = useState('')
  const [location, setLocation] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [currentArtisanIndex, setCurrentArtisanIndex] = useState(0)

  // Auto-rotate artisan images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentArtisanIndex((prev) => (prev + 1) % artisanImages.length)
    }, 4000) // Change every 4 seconds

    return () => clearInterval(interval)
  }, [])

  return (
         <section className="bg-white py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
                         <div className="space-y-4">
               <div className="flex items-center space-x-3 mb-4">
                 <Logo size="lg" animated={true} />
                 <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                   Fix it right. Fix it now.
                 </h1>
               </div>
               <p className="text-sm sm:text-base md:text-lg lg:text-xl text-grey-600 max-w-md">
                 Professional artisans at your doorstep. Quality service, guaranteed.
               </p>
             </div>

            {/* Service Request Form */}
                         <div className="bg-grey-50 rounded-xl p-4 sm:p-6 space-y-4">
              <h3 className="text-lg font-semibold">Request an Artisan</h3>
              
              {/* Service Dropdown */}
              <div className="relative">
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="input-field appearance-none pr-10"
                >
                  <option value="">Select Service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-grey-400 pointer-events-none" />
              </div>

              {/* Location Input */}
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-grey-400" />
                <input
                  type="text"
                  placeholder="Enter location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="input-field pl-10"
                />
              </div>

              {/* Date and Time Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-grey-400" />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-grey-400" />
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
              </div>

              {/* CTA Button */}
              <motion.button
                onClick={openWaitlist}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-primary text-lg py-4"
              >
                Join the Waitlist
              </motion.button>
            </div>
          </motion.div>

                     {/* Right Column - Artisan Carousel */}
           <motion.div
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="hidden lg:flex justify-center lg:justify-end"
           >
            <div className="relative w-full max-w-md">
              {/* Artisan Illustration Carousel */}
              <div className="bg-grey-50 rounded-2xl p-4 sm:p-6 md:p-8 h-80 sm:h-96 border border-grey-200 relative overflow-hidden">
                <AnimatePresence mode="wait">
                                     <motion.div
                     key={currentArtisanIndex}
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: -20 }}
                     transition={{ duration: 0.5 }}
                     className="h-full flex flex-col items-center justify-center space-y-6"
                   >
                                           {/* Artisan Image */}
                      <div className="w-full h-full flex items-center justify-center overflow-hidden rounded-2xl bg-grey-100 border border-grey-200">
                        <img
                          src={artisanImages[currentArtisanIndex].image}
                          alt={artisanImages[currentArtisanIndex].alt}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            // Fallback to a placeholder if image fails to load
                            e.currentTarget.style.display = 'none';
                            const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                            if (nextElement) {
                              nextElement.style.display = 'flex';
                            }
                          }}
                        />
                        <div className="hidden w-full h-full items-center justify-center bg-gradient-to-br from-grey-50 to-grey-100 rounded-2xl">
                          <div className="text-center p-4">
                            <div className="w-20 h-20 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                            </div>
                            <div className="text-xs text-grey-500 uppercase tracking-wide font-medium">
                              Professional {artisanImages[currentArtisanIndex].title.split(' ')[1]}
                            </div>
                            <div className="text-xs text-grey-400 mt-1">
                              High-quality service
                            </div>
                          </div>
                        </div>
                      </div>
                   </motion.div>
                </AnimatePresence>
                
                                 {/* Progress Indicators */}
                 <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                   {artisanImages.map((_, index) => (
                     <motion.div
                       key={index}
                       className={`w-2 h-2 rounded-full ${
                         index === currentArtisanIndex ? 'bg-black' : 'bg-grey-300'
                       }`}
                       animate={{
                         scale: index === currentArtisanIndex ? 1.2 : 1,
                       }}
                       transition={{ duration: 0.3 }}
                     />
                   ))}
                 </div>
              </div>
              
                             {/* Floating Elements */}
               <motion.div
                 animate={{ 
                   y: [-10, 10, -10],
                   rotate: [0, 5, 0, -5, 0]
                 }}
                 transition={{ duration: 4, repeat: Infinity }}
                 className="absolute -top-4 -right-4 w-16 h-16 bg-black rounded-full flex items-center justify-center shadow-lg"
               >
                 <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                 </svg>
               </motion.div>
               
               <motion.div
                 animate={{ 
                   y: [10, -10, 10],
                   scale: [1, 1.1, 1]
                 }}
                 transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                 className="absolute -bottom-4 -left-4 w-12 h-12 bg-grey-200 rounded-full flex items-center justify-center shadow-md"
               >
                 <svg className="w-6 h-6 text-grey-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                 </svg>
               </motion.div>

               {/* Additional floating elements */}
               <motion.div
                 animate={{ 
                   x: [-5, 5, -5],
                   opacity: [0.7, 1, 0.7]
                 }}
                 transition={{ duration: 6, repeat: Infinity, delay: 2 }}
                 className="absolute top-1/2 -right-8 w-3 h-3 bg-black rounded-full"
               />
               
               <motion.div
                 animate={{ 
                   x: [5, -5, 5],
                   scale: [0.8, 1.2, 0.8]
                 }}
                 transition={{ duration: 7, repeat: Infinity, delay: 3 }}
                 className="absolute bottom-1/3 -left-6 w-2 h-2 bg-grey-400 rounded-full"
               />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
