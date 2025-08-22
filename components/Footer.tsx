'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'
import Logo from './Logo'

// Define which links should be disabled
const disabledLinks = ['/express', '/technology', '/roadmap']

const footerSections = [
  {
    title: 'BetaFix',
    description: 'Connecting skilled professionals with customers who need quality services.',
    links: []
  },
  {
    title: 'Services',
    links: [
      { name: 'Home & Building Services', href: '/services/home-building' },
      { name: 'Vehicle & Machinery', href: '/services/vehicle-machinery' },
      { name: 'Appliance & Electronics', href: '/services/appliance-electronics' },
      { name: 'Personal & Lifestyle Services', href: '/services/personal-lifestyle' },
      { name: 'Specialist Services', href: '/services/specialist' }
    ]
  },
     {
     title: 'Company',
     links: [
       { name: 'About Us', href: '/about' },
       { name: 'Technology', href: '/technology' },
       { name: 'Express', href: '/express' },
       { name: 'Roadmap', href: '/roadmap' },
       { name: 'Contact', href: '/contact' },
       { name: 'Privacy Policy', href: '/privacy' },
       { name: 'Terms of Service', href: '/terms' }
     ]
   },
  {
    title: 'Support',
    links: [
      { name: 'Help Center', href: '/help' },
      { name: 'Customer Support', href: '/support/customer' },
      { name: 'Artisan Support', href: '/support/artisan' },
      { name: 'FAQ', href: '/faq' }
    ]
  }
]

const socialLinks = [
  { icon: Facebook, href: 'https://www.facebook.com/profile.php?id=61579063048768', name: 'Facebook' },
  { icon: Twitter, href: 'https://x.com/BetaFixng', name: 'Twitter' },
  { icon: Instagram, href: 'https://www.instagram.com/betafixng/', name: 'Instagram' },
  { icon: Linkedin, href: '#', name: 'LinkedIn' }
]

const renderFooterLink = (link: { name: string; href: string }) => {
  const isDisabled = disabledLinks.includes(link.href)
  
  if (isDisabled) {
    return (
      <span 
        className="text-sm text-grey-300 hover:text-white transition-colors duration-200 cursor-not-allowed relative group"
        title="Coming Soon"
      >
        {link.name}
        <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
          Coming Soon
        </span>
      </span>
    )
  }

  return (
    <Link 
      href={link.href}
      className="text-sm text-grey-300 hover:text-white transition-colors duration-200"
    >
      {link.name}
    </Link>
  )
}

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {footerSections.map((section) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-bold mb-4">
                {section.title === 'BetaFix' ? (
                  <div className="flex items-center space-x-2">
                    <Logo size="sm" />
                    <span>BetaFix</span>
                  </div>
                ) : (
                  section.title
                )}
              </h3>
              {section.description && (
                <p className="text-sm text-grey-300 mb-4 leading-relaxed">
                  {section.description}
                </p>
              )}
              {section.links.length > 0 && (
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      {renderFooterLink(link)}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-grey-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="flex items-center">
              <span className="text-grey-400">© 2025 BetaFix Technologies Inc.</span>
            </div>

                         {/* Social Links */}
             <div className="flex items-center space-x-4">
               {socialLinks.map((social) => (
                 <Link
                   key={social.name}
                   href={social.href}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="text-grey-400 hover:text-white transition-colors duration-200"
                 >
                   <social.icon className="w-5 h-5" />
                 </Link>
               ))}
             </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
