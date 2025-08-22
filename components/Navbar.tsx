'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useWaitlist } from '@/contexts/WaitlistContext'
import Logo from './Logo'

export default function Navbar() {
  const { openWaitlist } = useWaitlist()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Define which links should be disabled
  const disabledLinks = ['/express', '/shuttle', '/technology', '/roadmap']

  const navigationLinks = [
    { href: '/about', label: 'About' },
    { href: '/express', label: 'Express' },
    { href: '/shuttle', label: 'Shuttle' },
    { href: '/technology', label: 'Technology' },
    { href: '/roadmap', label: 'Roadmap' },
    { href: '/contact', label: 'Contact' }
  ]

  const handleLinkClick = (href: string, e: React.MouseEvent) => {
    if (disabledLinks.includes(href)) {
      e.preventDefault()
      // You can add a toast notification here if needed
      console.log('Coming Soon!')
    }
  }

  const renderLink = (link: { href: string; label: string }, isMobile = false) => {
    const isDisabled = disabledLinks.includes(link.href)
    
    if (isDisabled) {
      return (
        <span 
          className={`${
            isMobile 
              ? 'block px-4 py-2 text-grey-300 hover:text-white hover:bg-grey-800 rounded-lg transition-colors cursor-not-allowed' 
              : 'text-grey-300 hover:text-white transition-colors text-base font-medium cursor-not-allowed'
          } relative group`}
          title="Coming Soon"
        >
          {link.label}
          <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
            Coming Soon
          </span>
        </span>
      )
    }

    return (
      <Link 
        href={link.href} 
        className={`${
          isMobile 
            ? 'block px-4 py-2 text-grey-300 hover:text-white hover:bg-grey-800 rounded-lg transition-colors' 
            : 'text-grey-300 hover:text-white transition-colors text-base font-medium'
        }`}
        onClick={(e) => handleLinkClick(link.href, e)}
      >
        {link.label}
      </Link>
    )
  }

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black text-white shadow-lg border-b border-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
                     {/* Logo */}
           <div className="flex-shrink-0">
             <Link href="/" className="flex items-center space-x-3">
               <Logo size="lg" animated={true} />
               <span className="text-3xl font-bold">BetaFix</span>
             </Link>
           </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationLinks.map((link) => (
              <div key={link.href}>
                {renderLink(link)}
              </div>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-2 sm:space-x-4 md:space-x-6">
            {/* Login Link */}
            <Link href="/login" className="text-xs sm:text-sm font-medium hover:text-grey-300 transition-colors">
              Log in
            </Link>

            {/* Join Waitlist Button */}
            <button 
              onClick={openWaitlist}
              className="bg-white text-black px-3 sm:px-4 md:px-6 py-2.5 rounded-lg text-sm sm:text-base font-medium hover:bg-grey-100 transition-colors"
            >
              Join Waitlist
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-grey-800 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-grey-800"
            >
              <div className="py-4 space-y-4">
                {/* Navigation Links */}
                <div className="space-y-2">
                  {navigationLinks.map((link) => (
                    <div key={link.href}>
                      {renderLink(link, true)}
                    </div>
                  ))}
                </div>

                {/* Login Link */}
                <div>
                  <Link
                    href="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-2 text-grey-300 hover:text-white hover:bg-grey-800 rounded-lg transition-colors"
                  >
                    Log in
                  </Link>
                </div>

                {/* Join Waitlist Button */}
                <div className="px-4 pt-2">
                  <button
                    onClick={() => {
                      openWaitlist()
                      setIsMobileMenuOpen(false)
                    }}
                    className="w-full bg-white text-black px-4 py-3 rounded-lg font-medium hover:bg-grey-100 transition-colors"
                  >
                    Join Waitlist
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}
