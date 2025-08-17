'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Plus, Clock, CheckCircle, XCircle, MapPin, Calendar, User } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

// Dummy data for demonstration
const serviceRequests = [
  {
    id: 1,
    service: 'Plumber',
    location: 'Lagos, Nigeria',
    date: '2024-01-15',
    time: '10:00 AM',
    status: 'pending',
    artisan: null,
    description: 'Leaking faucet in kitchen'
  },
  {
    id: 2,
    service: 'Electrician',
    location: 'Victoria Island, Lagos',
    date: '2024-01-14',
    time: '2:00 PM',
    status: 'active',
    artisan: 'John Doe',
    description: 'Electrical wiring issue'
  },
  {
    id: 3,
    service: 'Mechanic',
    location: 'Ikeja, Lagos',
    date: '2024-01-13',
    time: '9:00 AM',
    status: 'completed',
    artisan: 'Mike Johnson',
    description: 'Car engine check'
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-800'
    case 'active':
      return 'bg-blue-100 text-blue-800'
    case 'completed':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-grey-100 text-grey-800'
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'pending':
      return <Clock className="w-4 h-4" />
    case 'active':
      return <User className="w-4 h-4" />
    case 'completed':
      return <CheckCircle className="w-4 h-4" />
    default:
      return <Clock className="w-4 h-4" />
  }
}

export default function CustomerDashboard() {
  const [activeTab, setActiveTab] = useState('all')

  const filteredRequests = activeTab === 'all' 
    ? serviceRequests 
    : serviceRequests.filter(request => request.status === activeTab)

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
              <h1 className="text-3xl font-bold text-black">Your Requests</h1>
              <p className="text-grey-600 mt-2">Manage your service requests and track their progress</p>
            </div>
            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary flex items-center"
              >
                <Plus className="w-5 h-5 mr-2" />
                Request New Artisan
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-grey-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'all', label: 'All Requests', count: serviceRequests.length },
                { id: 'pending', label: 'Pending', count: serviceRequests.filter(r => r.status === 'pending').length },
                { id: 'active', label: 'Active', count: serviceRequests.filter(r => r.status === 'active').length },
                { id: 'completed', label: 'Completed', count: serviceRequests.filter(r => r.status === 'completed').length }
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

        {/* Service Requests */}
        <div className="space-y-6">
          {filteredRequests.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 bg-grey-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-grey-400" />
              </div>
              <h3 className="text-lg font-medium text-grey-900 mb-2">No requests found</h3>
              <p className="text-grey-600">Get started by requesting your first artisan service.</p>
            </motion.div>
          ) : (
            filteredRequests.map((request, index) => (
              <motion.div
                key={request.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-black">{request.service}</h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                        {getStatusIcon(request.status)}
                        <span className="ml-1 capitalize">{request.status}</span>
                      </span>
                    </div>
                    
                    <p className="text-grey-600 mb-4">{request.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center text-grey-600">
                        <MapPin className="w-4 h-4 mr-2" />
                        {request.location}
                      </div>
                      <div className="flex items-center text-grey-600">
                        <Calendar className="w-4 h-4 mr-2" />
                        {request.date} at {request.time}
                      </div>
                      {request.artisan && (
                        <div className="flex items-center text-grey-600">
                          <User className="w-4 h-4 mr-2" />
                          {request.artisan}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="ml-6 flex flex-col space-y-2">
                    {request.status === 'pending' && (
                      <>
                        <button className="btn-primary text-sm py-2 px-4">
                          Accept
                        </button>
                        <button className="btn-secondary text-sm py-2 px-4">
                          Decline
                        </button>
                      </>
                    )}
                    {request.status === 'active' && (
                      <button className="btn-primary text-sm py-2 px-4">
                        Track
                      </button>
                    )}
                    {request.status === 'completed' && (
                      <button className="btn-secondary text-sm py-2 px-4">
                        Rate Service
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
