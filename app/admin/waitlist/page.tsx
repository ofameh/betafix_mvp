'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Download, Users, UserCheck, Wrench } from 'lucide-react'

interface WaitlistEntry {
  id: string
  fullName: string
  email: string
  phoneNumber: string
  userType: 'customer' | 'artisan'
  artisanType?: string
  timestamp: string
}

export default function WaitlistAdminPage() {
  const [waitlistData, setWaitlistData] = useState<WaitlistEntry[]>([])
  const [filter, setFilter] = useState<'all' | 'customer' | 'artisan'>('all')

  useEffect(() => {
    // Load waitlist data from localStorage
    const data = localStorage.getItem('betafix_waitlist')
    if (data) {
      setWaitlistData(JSON.parse(data))
    }
  }, [])

  const filteredData = waitlistData.filter(entry => {
    if (filter === 'all') return true
    return entry.userType === filter
  })

  const customerCount = waitlistData.filter(entry => entry.userType === 'customer').length
  const artisanCount = waitlistData.filter(entry => entry.userType === 'artisan').length

  const exportData = () => {
    const csvContent = [
      ['Full Name', 'Email', 'Phone Number', 'User Type', 'Artisan Type', 'Timestamp'],
      ...filteredData.map(entry => [
        entry.fullName,
        entry.email,
        entry.phoneNumber,
        entry.userType,
        entry.artisanType || '',
        new Date(entry.timestamp).toLocaleString()
      ])
    ].map(row => row.map(field => `"${field}"`).join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `betafix-waitlist-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-grey-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-black mb-2">Waitlist Admin</h1>
          <p className="text-grey-600">Manage and view waitlist submissions</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg p-6 shadow-sm border border-grey-200"
          >
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-grey-600">Total Submissions</p>
                <p className="text-2xl font-bold text-black">{waitlistData.length}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-lg p-6 shadow-sm border border-grey-200"
          >
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <UserCheck className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-grey-600">Customers</p>
                <p className="text-2xl font-bold text-black">{customerCount}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-lg p-6 shadow-sm border border-grey-200"
          >
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Wrench className="w-6 h-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-grey-600">Artisans</p>
                <p className="text-2xl font-bold text-black">{artisanCount}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Filters and Export */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all' 
                  ? 'bg-black text-white' 
                  : 'bg-white text-black border border-grey-300 hover:bg-grey-50'
              }`}
            >
              All ({waitlistData.length})
            </button>
            <button
              onClick={() => setFilter('customer')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'customer' 
                  ? 'bg-black text-white' 
                  : 'bg-white text-black border border-grey-300 hover:bg-grey-50'
              }`}
            >
              Customers ({customerCount})
            </button>
            <button
              onClick={() => setFilter('artisan')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'artisan' 
                  ? 'bg-black text-white' 
                  : 'bg-white text-black border border-grey-300 hover:bg-grey-50'
              }`}
            >
              Artisans ({artisanCount})
            </button>
          </div>

          <button
            onClick={exportData}
            className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg font-medium hover:bg-grey-800 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-lg shadow-sm border border-grey-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-grey-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-grey-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-grey-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-grey-500 uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-grey-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-grey-500 uppercase tracking-wider">
                    Artisan Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-grey-500 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-grey-200">
                {filteredData.map((entry, index) => (
                  <motion.tr
                    key={entry.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-grey-50"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-black">
                      {entry.fullName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-grey-600">
                      {entry.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-grey-600">
                      {entry.phoneNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        entry.userType === 'customer' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-orange-100 text-orange-800'
                      }`}>
                        {entry.userType}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-grey-600">
                      {entry.artisanType || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-grey-600">
                      {new Date(entry.timestamp).toLocaleDateString()}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredData.length === 0 && (
            <div className="text-center py-12">
              <p className="text-grey-500">No waitlist entries found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
