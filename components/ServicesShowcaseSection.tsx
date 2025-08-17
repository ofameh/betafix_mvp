'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Home, Car, Smartphone, User, Settings, ChevronLeft, ChevronRight } from 'lucide-react'
import { useWaitlist } from '@/contexts/WaitlistContext'

// Custom Siren Icon Component
const SirenIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="8"/>
    <path d="M12 4v4"/>
    <path d="M12 16v4"/>
    <path d="M4 12h4"/>
    <path d="M16 12h4"/>
    <path d="M6.34 6.34l2.83 2.83"/>
    <path d="M14.83 14.83l2.83 2.83"/>
    <path d="M6.34 17.66l2.83-2.83"/>
    <path d="M14.83 5.17l2.83-2.83"/>
  </svg>
)

const serviceCategories = [
  {
    icon: Home,
    title: 'Home & Building Services',
    description: 'From plumbing to electrical work, we\'ve got your home covered.',
    services: ['Plumbing', 'Electrical', 'Carpentry', 'Painting', 'Cleaning', 'Gardening']
  },
  {
    icon: Car,
    title: 'Vehicle & Machinery',
    description: 'Professional mechanics and technicians for all your vehicle needs.',
    services: ['Car Repair', 'Motorcycle Service', 'Heavy Machinery', 'Equipment Maintenance']
  },
  {
    icon: Smartphone,
    title: 'Appliance & Electronics',
    description: 'Expert technicians for all your electronic and appliance repairs.',
    services: ['Phone Repair', 'Computer Service', 'Home Appliances', 'TV Installation']
  },
  {
    icon: User,
    title: 'Personal & Lifestyle',
    description: 'Services that make your life easier and more comfortable.',
    services: ['Hair Styling', 'Makeup Artist', 'Personal Trainer', 'Photography']
  },
  {
    icon: Settings,
    title: 'Specialist Services',
    description: 'Specialized services for unique and technical requirements.',
    services: ['AC Installation', 'Solar Panel Setup', 'Security Systems', 'Smart Home']
  },
  {
    icon: SirenIcon,
    title: 'Emergency Services',
    description: '24/7 emergency response for urgent repairs and maintenance.',
    services: ['BetaFix Express Hotline', 'Emergency Plumbing', 'Electrical Emergencies', 'Gas Leaks']
  }
]

export default function ServicesShowcaseSection() {
  const { openWaitlist } = useWaitlist()
  const [currentPage, setCurrentPage] = useState(0)
  const [currentMobileIndex, setCurrentMobileIndex] = useState(0)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  
  // Calculate total pages (3 cards per page for desktop)
  const cardsPerPage = 3
  const totalPages = Math.ceil(serviceCategories.length / cardsPerPage)
  
  // Get current set of cards for desktop
  const startIndex = currentPage * cardsPerPage
  const endIndex = startIndex + cardsPerPage
  const currentCards = serviceCategories.slice(startIndex, endIndex)
  
  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages)
  }
  
  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages)
  }

  // Mobile navigation
  const nextMobileCard = () => {
    setCurrentMobileIndex((prev) => (prev + 1) % serviceCategories.length)
  }
  
  const prevMobileCard = () => {
    setCurrentMobileIndex((prev) => (prev - 1 + serviceCategories.length) % serviceCategories.length)
  }

  // Auto-scroll functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % totalPages)
      setCurrentMobileIndex((prev) => (prev + 1) % serviceCategories.length)
    }, 4000) // Change page every 4 seconds

    return () => clearInterval(interval)
  }, [totalPages])

  return (
    <section className="bg-gray-50 py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-4">
            Comprehensive Service Categories
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            From home repairs to specialized services, we connect you with skilled professionals for every need.
          </p>
        </motion.div>

        {/* Mobile View - Single Card with Horizontal Scroll */}
        <div className="lg:hidden">
          <div className="relative">
            {/* Navigation Arrows */}
            <button
              onClick={prevMobileCard}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 hover:shadow-xl transition-all duration-200"
              aria-label="Previous service"
            >
              <ChevronLeft className="w-5 h-5 text-black" />
            </button>
            
            <button
              onClick={nextMobileCard}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 hover:shadow-xl transition-all duration-200"
              aria-label="Next service"
            >
              <ChevronRight className="w-5 h-5 text-black" />
            </button>

            {/* Single Card Container */}
            <div className="px-12"> {/* Padding for navigation arrows */}
              <motion.div
                key={currentMobileIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                {/* Icon */}
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-6">
                  {React.createElement(serviceCategories[currentMobileIndex].icon, { className: "w-8 h-8 text-black" })}
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-semibold text-black mb-3">
                  {serviceCategories[currentMobileIndex].title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {serviceCategories[currentMobileIndex].description}
                </p>
                
                {/* Services List */}
                <div className="space-y-3">
                  {serviceCategories[currentMobileIndex].services.map((service, serviceIndex) => (
                    <motion.div
                      key={service}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: serviceIndex * 0.05 }}
                      className="flex items-center text-sm text-gray-700"
                    >
                      <div className="w-2 h-2 bg-black rounded-full mr-3 flex-shrink-0" />
                      <span className="font-medium">{service}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Mobile Page Indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {serviceCategories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentMobileIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 hover:bg-gray-400 ${
                    index === currentMobileIndex ? 'bg-black w-6' : 'bg-gray-300 w-2'
                  }`}
                  aria-label={`Go to service ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Desktop View - 3 Cards with Pagination */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Navigation Arrows */}
            <button
              onClick={prevPage}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 hover:shadow-xl transition-all duration-200"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-6 h-6 text-black" />
            </button>
            
            <button
              onClick={nextPage}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 hover:shadow-xl transition-all duration-200"
              aria-label="Next page"
            >
              <ChevronRight className="w-6 h-6 text-black" />
            </button>

            {/* Cards Grid */}
            <div className="px-16"> {/* Padding for navigation arrows */}
              <div className="grid grid-cols-3 gap-8">
                {currentCards.map((category, index) => (
                  <motion.div
                    key={category.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-2xl p-6 h-full shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                  >
                    {/* Icon */}
                    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-6">
                      <category.icon className="w-8 h-8 text-black" />
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-xl font-semibold text-black mb-3">
                      {category.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-gray-700 mb-6 leading-relaxed">
                      {category.description}
                    </p>
                    
                    {/* Services List */}
                    <div className="space-y-3">
                      {category.services.map((service, serviceIndex) => (
                        <motion.div
                          key={service}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: (index * 0.1) + (serviceIndex * 0.05) }}
                          className="flex items-center text-sm text-gray-700"
                        >
                          <div className="w-2 h-2 bg-black rounded-full mr-3 flex-shrink-0" />
                          <span className="font-medium">{service}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Desktop Page Indicators */}
            <div className="flex justify-center mt-8 space-x-3">
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index)}
                  className={`h-2 rounded-full transition-all duration-300 hover:bg-gray-400 ${
                    index === currentPage ? 'bg-black w-8' : 'bg-gray-300 w-2'
                  }`}
                  aria-label={`Go to page ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Can't find what you're looking for? We're constantly expanding our service categories to meet your needs.
          </p>
          <button 
            onClick={openWaitlist}
            className="bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 hover:scale-105"
          >
            Request Custom Service
          </button>
        </motion.div>
      </div>
    </section>
  )
}
