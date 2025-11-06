'use client'

import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'

const GalleryHero = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-32 pb-16">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900"></div>

      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-10">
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

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header - Premium White Frame Design */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center relative group max-w-5xl mx-auto"
        >
          {/* Outer Glow Effect */}
          <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
          
          {/* Main White Frame */}
          <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 p-6 md:p-8 group-hover:border-orange-300 transition-all duration-500">
            {/* Decorative Corner Elements */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-orange-500/30 rounded-tl-lg"></div>
            <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-orange-500/30 rounded-tr-lg"></div>
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-orange-500/30 rounded-bl-lg"></div>
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-orange-500/30 rounded-br-lg"></div>
            
            {/* Content */}
            <div className="relative z-10">
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 border-2 border-orange-100/50 shadow-inner">
                {/* Badge */}
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full text-orange-600 text-sm font-bold mb-6 border border-orange-300"
                >
                  <Camera className="h-4 w-4" />
                  Galeria jonë
                </motion.span>
                
                {/* Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6"
                >
                  <span className="block text-gray-900">Projektet</span>
                  <span className="block text-orange-600">Tona</span>
                </motion.h1>
                
                {/* Divider */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto mb-6"
                ></motion.div>
                
                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="text-lg md:text-xl lg:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-semibold"
                >
                  Shihni koleksionin e projektave tona të realizuara me teknologjinë <span className="text-orange-600 font-bold">Light Steel Framing</span>
                </motion.p>
              </div>
            </div>
            
            {/* Accent Line */}
            <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default GalleryHero

