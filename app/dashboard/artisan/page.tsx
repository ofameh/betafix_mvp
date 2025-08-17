'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Clock, CheckCircle, MapPin, Calendar, User, DollarSign, Star } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

// Dummy data for demonstration
const availableJobs = [
  {
    id: 1,
    service: 'Plumber',
    location: 'Lagos, Nigeria',
    date: '2024-01-15',
    time: '10:00 AM',
    customer: 'Sarah Johnson',
    description: 'Leaking faucet in kitchen needs immediate repair',
    estimatedDuration: '2 hours',
    budget: '₦15,000',
    rating: undefined,
    review: undefined
  },
  {
    id: 2,
    service: 'Electrician',
    location: 'Victoria Island, Lagos',
    date: '2024-01-15',
    time: '2:00 PM',
    customer: 'Michael Chen',
    description: 'Electrical wiring issue in living room',
    estimatedDuration: '3 hours',
    budget: '₦25,000',
    rating: undefined,
    review: undefined
  },
  {
    id: 3,
    service: 'Mechanic',
    location: 'Ikeja, Lagos',
    date: '2024-01-16',
    time: '9:00 AM',
    customer: 'David Wilson',
    description: 'Car engine check and oil change',
    estimatedDuration: '1.5 hours',
    budget: '₦20,000',
    rating: undefined,
    review: undefined
  }
]

const acceptedJobs = [
  {
    id: 4,
    service: 'Carpenter',
    location: 'Lekki, Lagos',
    date: '2024-01-14',
    time: '11:00 AM',
    customer: 'Emma Davis',
    description: 'Furniture assembly and repair',
    estimatedDuration: '4 hours',
    budget: '₦30,000',
    status: 'in-progress',
    rating: undefined,
    review: undefined
  }
]

const completedJobs = [
  {
    id: 5,
    service: 'Painter',
    location: 'Surulere, Lagos',
    date: '2024-01-13',
    time: '8:00 AM',
    customer: 'Robert Brown',
    description: 'House interior painting',
    estimatedDuration: '6 hours',
    budget: '₦45,000',
    rating: 5,
    review: 'Excellent work! Very professional and clean.'
  }
]

export default function ArtisanDashboard() {
  const [activeTab, setActiveTab] = useState('available')

  const getTabData = () => {
    switch (activeTab) {
      case 'available':
        return availableJobs
      case 'accepted':
        return acceptedJobs
      case 'completed':
        return completedJobs
      default:
        return []
    }
  }

  const currentJobs = getTabData()

  return (
    <div className="min-h-screen bg-grey-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-black">Artisan Dashboard</h1>
              <p className="text-grey-600 mt-2">Manage your jobs and earnings</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-grey-600">Total Earnings</p>
                <p className="text-2xl font-bold text-black">₦75,000</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-grey-600">Jobs Completed</p>
                <p className="text-2xl font-bold text-black">12</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-grey-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'available', label: 'Available Jobs', count: availableJobs.length },
                { id: 'accepted', label: 'Accepted', count: acceptedJobs.length },
                { id: 'completed', label: 'Completed', count: completedJobs.length }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-black text-black'
                      : 'border-transparent text-grey-500 hover:text-grey-700 hover:border-grey-300'
                  }`}
                >
                  {tab.label}
                  <span className="ml-2 bg-grey-100 text-grey-600 py-0.5 px-2 rounded-full text-xs">
                    {tab.count}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Jobs */}
        <div className="space-y-6">
          {currentJobs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 bg-grey-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-grey-400" />
              </div>
              <h3 className="text-lg font-medium text-grey-900 mb-2">No jobs found</h3>
              <p className="text-grey-600">
                {activeTab === 'available' && 'No available jobs at the moment. Check back later!'}
                {activeTab === 'accepted' && 'You haven\'t accepted any jobs yet.'}
                {activeTab === 'completed' && 'You haven\'t completed any jobs yet.'}
              </p>
            </motion.div>
          ) : (
            currentJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-black">{job.service}</h3>
                      <div className="flex items-center space-x-4">
                        <span className="text-lg font-semibold text-green-600">{job.budget}</span>
                        {activeTab === 'completed' && job.rating && (
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="ml-1 text-sm text-grey-600">{job.rating}/5</span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-grey-600 mb-4">{job.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center text-grey-600">
                        <MapPin className="w-4 h-4 mr-2" />
                        {job.location}
                      </div>
                      <div className="flex items-center text-grey-600">
                        <Calendar className="w-4 h-4 mr-2" />
                        {job.date} at {job.time}
                      </div>
                      <div className="flex items-center text-grey-600">
                        <User className="w-4 h-4 mr-2" />
                        {job.customer}
                      </div>
                      <div className="flex items-center text-grey-600">
                        <Clock className="w-4 h-4 mr-2" />
                        {job.estimatedDuration}
                      </div>
                    </div>

                    {activeTab === 'completed' && job.review && (
                      <div className="mt-4 p-3 bg-grey-50 rounded-lg">
                        <p className="text-sm text-grey-700 italic">"{job.review}"</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="ml-6 flex flex-col space-y-2">
                    {activeTab === 'available' && (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="btn-primary text-sm py-2 px-4"
                        >
                          Accept Job
                        </motion.button>
                        <button className="btn-secondary text-sm py-2 px-4">
                          View Details
                        </button>
                      </>
                    )}
                    {activeTab === 'accepted' && (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="btn-primary text-sm py-2 px-4"
                        >
                          Start Job
                        </motion.button>
                        <button className="btn-secondary text-sm py-2 px-4">
                          Contact Customer
                        </button>
                      </>
                    )}
                    {activeTab === 'completed' && (
                      <button className="btn-secondary text-sm py-2 px-4">
                        View Details
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="card text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-black mb-2">This Month</h3>
            <p className="text-2xl font-bold text-blue-600">₦45,000</p>
          </div>
          
          <div className="card text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-black mb-2">Completed Jobs</h3>
            <p className="text-2xl font-bold text-green-600">8</p>
          </div>
          
          <div className="card text-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-lg font-semibold text-black mb-2">Average Rating</h3>
            <p className="text-2xl font-bold text-yellow-600">4.8/5</p>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}
