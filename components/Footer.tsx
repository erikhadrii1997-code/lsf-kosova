'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Instagram, Mail, Phone, MapPin, Clock } from 'lucide-react'
import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks: {
    company: { name: string; href: string }[];
    services: { name: string; href: string }[];
    legal: { name: string; href: string }[];
  } = {
    company: [
      { name: 'Rreth neve', href: '/about' },
      { name: 'Shërbime', href: '/services' },
      { name: 'Produktet', href: '/products' },
      { name: 'Galeri', href: '/gallery' },
    ],
    services: [
      { name: 'Light Steel Framing', href: '/services/lsf' },
      { name: 'Ndërtim Industriale', href: '/objekte-industriale' },
    ],
    legal: [],
  }

  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/profile.php?id=100088952504628', label: 'Facebook' },
    { icon: Instagram, href: 'https://www.instagram.com/lsf.kosova/', label: 'Instagram' },
  ]

  return (
    <footer className="relative bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900 border-t border-orange-500/20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 102, 0, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 102, 0, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12">
          {/* Company Info - White Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative group"
          >
            {/* Outer Glow Effect */}
            <div className="absolute -inset-2 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Main White Frame */}
            <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 p-6 group-hover:border-orange-300 transition-all duration-500 h-full">
              {/* Decorative Corner Elements */}
              <div className="absolute top-4 left-4 w-6 h-6 border-l-3 border-t-3 border-orange-500/30 rounded-tl-lg"></div>
              <div className="absolute top-4 right-4 w-6 h-6 border-r-3 border-t-3 border-orange-500/30 rounded-tr-lg"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 border-l-3 border-b-3 border-orange-500/30 rounded-bl-lg"></div>
              <div className="absolute bottom-4 right-4 w-6 h-6 border-r-3 border-b-3 border-orange-500/30 rounded-br-lg"></div>
              
              <div className="relative z-10">
                <Link href="/" className="flex items-center mb-6">
                  <div className="relative bg-transparent">
                    <Image
                      src="/logo.png"
                      alt="LSF Kosova"
                      width={204}
                      height={50}
                      className="h-10 w-auto md:h-12 md:w-auto"
                      sizes="204px"
                      style={{ background: 'transparent' }}
                    />
                  </div>
                </Link>
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border-2 border-orange-100/50 shadow-inner mb-6">
                  <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                    Ne jemi një grup aktiv dhe dinamik biznesi të dedikuar në implementimin e
                    inovacioneve teknologjike, me cilësi të lartë, në përputhje me kërkesat dhe
                    parametrat e tregut.
                  </p>
                </div>
                <div className="flex space-x-3">
                  {socialLinks.map((social, index) => {
                    const SocialIcon = social.icon
                    return (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-all duration-300 shadow-lg"
                        aria-label={social.label}
                      >
                        <SocialIcon className="h-5 w-5" />
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Links - White Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative group"
          >
            {/* Outer Glow Effect */}
            <div className="absolute -inset-2 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Main White Frame */}
            <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 p-6 group-hover:border-orange-300 transition-all duration-500 h-full">
              {/* Decorative Corner Elements */}
              <div className="absolute top-4 left-4 w-6 h-6 border-l-3 border-t-3 border-orange-500/30 rounded-tl-lg"></div>
              <div className="absolute top-4 right-4 w-6 h-6 border-r-3 border-t-3 border-orange-500/30 rounded-tr-lg"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 border-l-3 border-b-3 border-orange-500/30 rounded-bl-lg"></div>
              <div className="absolute bottom-4 right-4 w-6 h-6 border-r-3 border-b-3 border-orange-500/30 rounded-br-lg"></div>
              
              <div className="relative z-10">
                <h4 className="text-gray-900 font-black mb-6 text-lg md:text-xl border-b-2 border-orange-200 pb-3">
                  Kompania
                </h4>
                <ul className="space-y-3">
                  {footerLinks.company.map((link, index) => (
                    <li key={index}>
                      <Link
                        href={link.href}
                        className="flex items-center text-gray-700 hover:text-orange-600 transition-colors group/link"
                      >
                        <div className="w-2 h-2 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 mr-3 group-hover/link:scale-125 transition-transform"></div>
                        <span className="font-semibold">{link.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Services - White Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative group"
          >
            {/* Outer Glow Effect */}
            <div className="absolute -inset-2 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Main White Frame */}
            <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 p-6 group-hover:border-orange-300 transition-all duration-500 h-full">
              {/* Decorative Corner Elements */}
              <div className="absolute top-4 left-4 w-6 h-6 border-l-3 border-t-3 border-orange-500/30 rounded-tl-lg"></div>
              <div className="absolute top-4 right-4 w-6 h-6 border-r-3 border-t-3 border-orange-500/30 rounded-tr-lg"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 border-l-3 border-b-3 border-orange-500/30 rounded-bl-lg"></div>
              <div className="absolute bottom-4 right-4 w-6 h-6 border-r-3 border-b-3 border-orange-500/30 rounded-br-lg"></div>
              
              <div className="relative z-10">
                <h4 className="text-gray-900 font-black mb-6 text-lg md:text-xl border-b-2 border-orange-200 pb-3">
                  Shërbime
                </h4>
                <ul className="space-y-3">
                  {footerLinks.services.map((link, index) => (
                    <li key={index}>
                      <Link
                        href={link.href}
                        className="flex items-center text-gray-700 hover:text-orange-600 transition-colors group/link"
                      >
                        <div className="w-2 h-2 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 mr-3 group-hover/link:scale-125 transition-transform"></div>
                        <span className="font-semibold">{link.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Contact Info - White Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative group"
          >
            {/* Outer Glow Effect */}
            <div className="absolute -inset-2 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Main White Frame */}
            <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 p-6 group-hover:border-orange-300 transition-all duration-500 h-full">
              {/* Decorative Corner Elements */}
              <div className="absolute top-4 left-4 w-6 h-6 border-l-3 border-t-3 border-orange-500/30 rounded-tl-lg"></div>
              <div className="absolute top-4 right-4 w-6 h-6 border-r-3 border-t-3 border-orange-500/30 rounded-tr-lg"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 border-l-3 border-b-3 border-orange-500/30 rounded-bl-lg"></div>
              <div className="absolute bottom-4 right-4 w-6 h-6 border-r-3 border-b-3 border-orange-500/30 rounded-br-lg"></div>
              
              <div className="relative z-10">
                <h4 className="text-gray-900 font-black mb-6 text-lg md:text-xl border-b-2 border-orange-200 pb-3">
                  Kontakti
                </h4>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg">
                      <Phone className="h-4 w-4 text-white" />
                    </div>
                    <a href="tel:+38349538435" className="text-gray-700 hover:text-orange-600 transition-colors font-semibold">
                      +383 (0) 49 538 435
                    </a>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg">
                      <Mail className="h-4 w-4 text-white" />
                    </div>
                    <a href="mailto:info@lsf-kosova.com" className="text-gray-700 hover:text-orange-600 transition-colors font-semibold">
                      info@lsf-kosova.com
                    </a>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg">
                      <MapPin className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-semibold">
                      Rr. Hermine Lekaj,<br />
                      Prishtina, Kosova 10000
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg">
                      <Clock className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-semibold">
                      E hënë – E premte<br />
                      8:00 – 16:00
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar - White Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="relative group"
        >
          {/* Outer Glow Effect */}
          <div className="absolute -inset-2 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Main White Frame */}
          <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 p-6 group-hover:border-orange-300 transition-all duration-500">
            {/* Decorative Corner Elements */}
            <div className="absolute top-4 left-4 w-6 h-6 border-l-3 border-t-3 border-orange-500/30 rounded-tl-lg"></div>
            <div className="absolute top-4 right-4 w-6 h-6 border-r-3 border-t-3 border-orange-500/30 rounded-tr-lg"></div>
            <div className="absolute bottom-4 left-4 w-6 h-6 border-l-3 border-b-3 border-orange-500/30 rounded-bl-lg"></div>
            <div className="absolute bottom-4 right-4 w-6 h-6 border-r-3 border-b-3 border-orange-500/30 rounded-br-lg"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl px-4 py-2 border-2 border-orange-100/50">
                <p className="text-gray-700 text-sm font-semibold">
                  © {currentYear} LSF Kosova. Të gjitha të drejtat e rezervuara.
                </p>
              </div>
              {footerLinks.legal.length > 0 && (
                <div className="flex space-x-4 md:space-x-6">
                  {footerLinks.legal.map((link, index) => (
                    <Link
                      key={index}
                      href={link.href}
                      className="text-gray-700 hover:text-orange-600 text-sm font-semibold transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer

