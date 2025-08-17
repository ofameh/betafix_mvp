'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronDown, CheckCircle } from 'lucide-react'

interface WaitlistModalProps {
  isOpen: boolean
  onClose: () => void
}

const artisanTypes = [
  'Plumber',
  'Electrician',
  'Mechanic',
  'Carpenter',
  'Painter',
  'Cleaner',
  'AC Technician',
  'Welder',
  'Hairdresser',
  'Tailor',
  'Other'
]

export default function WaitlistModal({ isOpen, onClose }: WaitlistModalProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    userType: 'customer',
    artisanType: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [showArtisanDropdown, setShowArtisanDropdown] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Store data in localStorage for now (you can replace with API call later)
      const waitlistData = {
        ...formData,
        timestamp: new Date().toISOString(),
        id: Date.now().toString()
      }

      // Get existing waitlist data
      const existingData = localStorage.getItem('betafix_waitlist')
      const allData = existingData ? JSON.parse(existingData) : []
      
      // Add new entry
      allData.push(waitlistData)
      
      // Save back to localStorage
      localStorage.setItem('betafix_waitlist', JSON.stringify(allData))

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setIsSubmitted(true)
      setTimeout(() => {
        onClose()
        setIsSubmitted(false)
        setFormData({
          fullName: '',
          email: '',
          phoneNumber: '',
          userType: 'customer',
          artisanType: ''
        })
      }, 2000)
    } catch (error) {
      console.error('Error submitting waitlist:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-grey-200">
              <h2 className="text-2xl font-bold text-black">Join the Waitlist</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-grey-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-grey-600" />
              </button>
            </div>

            {/* Success State */}
            {isSubmitted ? (
              <div className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </motion.div>
                <h3 className="text-xl font-semibold text-black mb-2">
                  Welcome to BetaFix!
                </h3>
                <p className="text-grey-600">
                  You've been added to our waitlist. We'll notify you when we launch!
                </p>
              </div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-grey-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    required
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-grey-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label htmlFor="phoneNumber" className="block text-sm font-medium text-grey-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    required
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                    className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-grey-700 mb-2">
                    I am a: *
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="userType"
                        value="customer"
                        checked={formData.userType === 'customer'}
                        onChange={(e) => handleInputChange('userType', e.target.value)}
                        className="w-4 h-4 text-black border-grey-300 focus:ring-black"
                      />
                      <span className="ml-3 text-grey-700">Customer</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="userType"
                        value="artisan"
                        checked={formData.userType === 'artisan'}
                        onChange={(e) => handleInputChange('userType', e.target.value)}
                        className="w-4 h-4 text-black border-grey-300 focus:ring-black"
                      />
                      <span className="ml-3 text-grey-700">Artisan</span>
                    </label>
                  </div>
                </div>

                {/* Artisan Type Dropdown */}
                {formData.userType === 'artisan' && (
                  <div>
                    <label htmlFor="artisanType" className="block text-sm font-medium text-grey-700 mb-2">
                      Artisan Type *
                    </label>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setShowArtisanDropdown(!showArtisanDropdown)}
                        className="w-full px-4 py-3 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent bg-white text-left flex items-center justify-between"
                      >
                        <span className={formData.artisanType ? 'text-black' : 'text-grey-500'}>
                          {formData.artisanType || 'Select artisan type'}
                        </span>
                        <ChevronDown className={`w-5 h-5 text-grey-400 transition-transform ${showArtisanDropdown ? 'rotate-180' : ''}`} />
                      </button>
                      
                      {showArtisanDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute z-10 w-full mt-1 bg-white border border-grey-300 rounded-lg shadow-lg max-h-60 overflow-y-auto"
                        >
                          {artisanTypes.map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => {
                                handleInputChange('artisanType', type)
                                setShowArtisanDropdown(false)
                              }}
                              className="w-full px-4 py-3 text-left hover:bg-grey-50 first:rounded-t-lg last:rounded-b-lg"
                            >
                              {type}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting || !formData.fullName || !formData.email || !formData.phoneNumber || (formData.userType === 'artisan' && !formData.artisanType)}
                  className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-grey-800 transition-colors disabled:bg-grey-300 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    'Join Waitlist'
                  )}
                </button>

                <p className="text-xs text-grey-500 text-center">
                  By joining the waitlist, you agree to receive updates about BetaFix launch and services.
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
