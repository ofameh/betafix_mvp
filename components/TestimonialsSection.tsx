'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { useWaitlist } from '@/contexts/WaitlistContext'

const testimonials = [
  {
    name: 'Chioma Okonkwo',
    role: 'Homeowner',
    location: 'Lekki, Lagos',
    rating: 5,
    content: 'Omo, this BetaFix thing is serious o! My pipe burst at 2am and I was panicking. Called them and the plumber came within 15 minutes. The guy was professional and fixed everything properly. No more water everywhere!',
    service: 'Plumbing',
    avatar: 'CO'
  },
  {
    name: 'Adebayo Adebisi',
    role: 'Restaurant Owner',
    location: 'Victoria Island, Lagos',
    rating: 4,
    content: 'As a restaurant owner, I can\'t afford downtime. When our generator had issues, BetaFix sent an electrician who knew exactly what to do. The guy was so good, I now use them for all my electrical work. Very reliable!',
    service: 'Electrical',
    avatar: 'AA'
  },
  {
    name: 'Fatima Hassan',
    role: 'Business Owner',
    location: 'Wuse Zone 2, Abuja',
    rating: 5,
    content: 'I was skeptical at first, but BetaFix proved me wrong. Their AC technician fixed our office AC in record time. The service was professional and the pricing was transparent. Highly recommend!',
    service: 'AC Installation',
    avatar: 'FH'
  },
  {
    name: 'Kemi Adebayo',
    role: 'Property Manager',
    location: 'Ikeja, Lagos',
    rating: 4,
    content: 'Managing multiple properties means I need reliable service providers. BetaFix has been a game-changer. Their artisans are always on time and do quality work. The app makes booking so easy!',
    service: 'Property Maintenance',
    avatar: 'KA'
  },
  {
    name: 'Usman Bello',
    role: 'Car Owner',
    location: 'Gwarinpa, Abuja',
    rating: 3,
    content: 'My car broke down on my way to an important meeting. Called BetaFix and their mechanic arrived in 20 minutes. Fixed the issue quickly and I made it to my meeting on time. Good service overall.',
    service: 'Car Repair',
    avatar: 'UB'
  },
  {
    name: 'Ngozi Eze',
    role: 'Homeowner',
    location: 'Surulere, Lagos',
    rating: 5,
    content: 'The electrician they sent was very knowledgeable. Fixed our wiring issues and even gave us tips on electrical safety. The service was worth every kobo. Will definitely use them again!',
    service: 'Electrical',
    avatar: 'NE'
  }
]

export default function TestimonialsSection() {
  const { openWaitlist } = useWaitlist()
  const [currentPage, setCurrentPage] = useState(0)
  const [currentMobileIndex, setCurrentMobileIndex] = useState(0)
  
  // Calculate total pages (3 cards per page for desktop)
  const cardsPerPage = 3
  const totalPages = Math.ceil(testimonials.length / cardsPerPage)
  
  // Get current set of testimonials for desktop
  const startIndex = currentPage * cardsPerPage
  const endIndex = startIndex + cardsPerPage
  const currentTestimonials = testimonials.slice(startIndex, endIndex)
  
  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages)
  }
  
  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages)
  }

  // Mobile navigation
  const nextMobileCard = () => {
    setCurrentMobileIndex((prev) => (prev + 1) % testimonials.length)
  }
  
  const prevMobileCard = () => {
    setCurrentMobileIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  // Auto-scroll functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % totalPages)
      setCurrentMobileIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000) // Change page every 5 seconds (slightly longer for testimonials)

    return () => clearInterval(interval)
  }, [totalPages, testimonials.length])

  return (
    <section className="bg-white py-12 lg:py-20">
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
            What Our Customers Say
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what thousands of satisfied customers have to say about BetaFix.
          </p>
        </motion.div>

        {/* Mobile View - Single Card with Horizontal Scroll */}
        <div className="lg:hidden">
          <div className="relative">
            {/* Navigation Arrows */}
            <button
              onClick={prevMobileCard}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 hover:shadow-xl transition-all duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-black" />
            </button>
            
            <button
              onClick={nextMobileCard}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 hover:shadow-xl transition-all duration-200"
              aria-label="Next testimonial"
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
                className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border border-gray-200"
              >
                {/* Header with Avatar and Quote */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-semibold text-gray-700">{testimonials[currentMobileIndex].avatar}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-black">{testimonials[currentMobileIndex].name}</h4>
                      <p className="text-sm text-gray-600">{testimonials[currentMobileIndex].role}</p>
                    </div>
                  </div>
                  <Quote className="w-6 h-6 text-gray-300" />
                </div>

                {/* Star Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonials[currentMobileIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Testimonial Content */}
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonials[currentMobileIndex].content}"
                </p>

                {/* Footer with Location and Service */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{testimonials[currentMobileIndex].location}</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    {testimonials[currentMobileIndex].service}
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Mobile Page Indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentMobileIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 hover:bg-gray-400 ${
                    index === currentMobileIndex ? 'bg-black w-6' : 'bg-gray-300 w-2'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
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

            {/* Testimonials Grid */}
            <div className="px-16"> {/* Padding for navigation arrows */}
              <div className="grid grid-cols-3 gap-8">
                {currentTestimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group"
                  >
                    <div className="bg-gray-50 rounded-2xl p-6 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-200">
                      {/* Header with Avatar and Quote */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-semibold text-gray-700">{testimonial.avatar}</span>
                          </div>
                          <div>
                            <h4 className="font-semibold text-black">{testimonial.name}</h4>
                            <p className="text-sm text-gray-600">{testimonial.role}</p>
                          </div>
                        </div>
                        <Quote className="w-6 h-6 text-gray-300" />
                      </div>

                      {/* Star Rating */}
                      <div className="flex items-center mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>

                      {/* Testimonial Content */}
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        "{testimonial.content}"
                      </p>

                      {/* Footer with Location and Service */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">{testimonial.location}</span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {testimonial.service}
                        </span>
                      </div>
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
      </div>
    </section>
  )
}
