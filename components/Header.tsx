'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { name: 'Ballina', href: '/', id: 'home' },
    { name: 'Rreth neve', href: '/about', id: 'about' },
    {
      name: 'Shërbime',
      href: '/services',
      id: 'services',
      submenu: [
        { name: 'Light Steel Framing', href: '/services/lsf' },
      ],
    },
    {
      name: 'Produktet',
      href: '/products',
      id: 'products',
      submenu: [
        { name: 'Shtëpi Vikendi', href: '/shtepi-vikendi' },
        { name: 'Shtëpi Mobile', href: '/shtepi-mobile' },
        { name: 'Objekte Industriale', href: '/objekte-industriale' },
      ],
    },
    { name: 'Galeri', href: '/gallery', id: 'gallery' },
    { name: 'Kontakti', href: '/contact', id: 'contact' },
  ]

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-dark-900 shadow-2xl py-4 transition-all duration-300 border-b border-white/10"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
              {/* Logo */}
              <Link href="/" className="flex items-center group mr-12 lg:mr-16">
                <div className="relative bg-transparent">
                  <Image
                    src="/logo.png"
                    alt="LSF Kosova"
                    width={204}
                    height={50}
                    className="h-10 w-auto md:h-12 md:w-auto transition-opacity group-hover:opacity-90"
                    priority
                    sizes="(max-width: 768px) 204px, 408px"
                    style={{ background: 'transparent' }}
                  />
                </div>
              </Link>

          {/* Desktop Navigation - Premium White and Orange Design */}
          <nav className="hidden lg:flex items-center space-x-6 flex-1">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => item.submenu && setActiveDropdown(item.id)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="relative group/nav px-4 py-2 rounded-lg font-bold text-sm uppercase tracking-wider transition-all duration-300"
                >
                  {/* Background on hover */}
                  <span className="absolute inset-0 bg-gradient-to-r from-orange-500/0 to-orange-600/0 group-hover/nav:from-orange-500/10 group-hover/nav:to-orange-600/10 rounded-lg transition-all duration-300"></span>
                  
                  {/* Text */}
                  <span className="relative z-10 text-gray-300 group-hover/nav:text-orange-500 transition-colors duration-300">
                    {item.name}
                    {item.submenu && <ChevronDown className="inline-block ml-1 h-4 w-4 group-hover/nav:text-orange-500 transition-colors" />}
                  </span>
                  
                  {/* Bottom accent line */}
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-orange-500 to-orange-600 group-hover/nav:w-3/4 rounded-full transition-all duration-300"></span>
                </Link>

                {/* Dropdown Menu - Premium White and Orange Design */}
                <AnimatePresence>
                  {item.submenu && activeDropdown === item.id && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-64 rounded-xl shadow-2xl overflow-hidden"
                    >
                      {/* White Frame Container */}
                      <div className="relative bg-white border-4 border-orange-200 rounded-xl overflow-hidden">
                        {/* Decorative Corner Elements */}
                        <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-orange-500/30 rounded-tl-lg"></div>
                        <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-orange-500/30 rounded-tr-lg"></div>
                        <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-orange-500/30 rounded-bl-lg"></div>
                        <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-orange-500/30 rounded-br-lg"></div>
                        
                        {/* Dropdown Items */}
                        <div className="relative z-10 bg-gradient-to-br from-gray-50 to-white p-2">
                          {item.submenu.map((subItem, index) => (
                            <Link
                              key={index}
                              href={subItem.href}
                              className="block px-4 py-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all duration-200 font-semibold border-b border-orange-100/50 last:border-0 group/sub"
                            >
                              <span className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-orange-500 rounded-full opacity-0 group-hover/sub:opacity-100 transition-opacity"></span>
                                {subItem.name}
                              </span>
                            </Link>
                          ))}
                        </div>
                        
                        {/* Accent Line */}
                        <div className="absolute left-0 top-1/2 w-1 h-16 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60"></div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Mobile Menu Button - Orange Design */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2 rounded-lg hover:bg-orange-500/20 transition-all duration-300 border-2 border-transparent hover:border-orange-500/50"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} className="text-orange-500" /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Premium White and Orange Design */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-dark-900 border-t border-white/10"
          >
            <nav className="container mx-auto px-4 py-6 space-y-4">
              {menuItems.map((item) => (
                <div key={item.id}>
                  <Link
                    href={item.href}
                    className="block py-3 px-4 rounded-lg text-gray-300 hover:text-orange-500 hover:bg-orange-500/10 transition-all duration-300 font-bold uppercase tracking-wider border-l-4 border-transparent hover:border-orange-500"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                  {item.submenu && (
                    <div className="pl-6 space-y-2 mt-2">
                      {item.submenu.map((subItem, index) => (
                        <Link
                          key={index}
                          href={subItem.href}
                          className="block py-2 px-4 rounded-lg text-sm text-gray-400 hover:text-orange-600 hover:bg-orange-50 transition-all duration-300 font-semibold border-l-2 border-transparent hover:border-orange-500"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header

