'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const LSFHero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900"></div>

      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header - Premium White Frame Design */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 relative group max-w-5xl mx-auto"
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
                  Shërbime
                </motion.span>
                
                {/* Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6"
                >
                  Light Steel <span className="text-orange-600">Framing</span>
                </motion.h1>
                
                {/* Divider */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto"
                ></motion.div>
              </div>
            </div>
            
            {/* Accent Line */}
            <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
          </div>
        </motion.div>

        {/* Hero Image with Premium White Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative group"
        >
          {/* Outer Glow Effect with Orange */}
          <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/30 via-orange-600/20 to-orange-500/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Main Frame Container */}
          <div className="relative transform group-hover:scale-[1.01] transition-all duration-500">
            {/* Premium White Frame with Orange Border */}
            <div className="relative bg-gradient-to-br from-white via-gray-50 to-white rounded-3xl p-3 shadow-2xl border-4 border-orange-200 group-hover:border-orange-400 transition-all duration-500">
              {/* Inner Frame with Orange Accent */}
              <div className="relative bg-gradient-to-br from-gray-100 to-white rounded-2xl p-2 border-2 border-orange-100/50 group-hover:border-orange-200/50 transition-all duration-500">
                {/* Photo Container */}
                <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
                  <div className="relative h-96 md:h-[500px] overflow-hidden">
                    <Image
                      src="https://lsf-kosova.com/wp-content/uploads/2023/01/4-1000x500.png"
                      alt="Light Steel Framing"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      priority
                      sizes="(max-width: 768px) 100vw, 90vw"
                    />
                    
                    {/* Gradient Overlay with Orange Tint */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-orange-900/10 to-transparent"></div>
                    
                    {/* Animated Border Glow - Orange */}
                    <div className="absolute inset-0 border-2 border-orange-500/0 group-hover:border-orange-500/70 rounded-xl transition-all duration-500"></div>
                    
                    {/* Professional Corner Brackets - Orange */}
                    <div className="absolute inset-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute top-0 left-0 w-12 h-12 border-l-4 border-t-4 border-orange-500 shadow-lg shadow-orange-500/50"></div>
                      <div className="absolute top-0 right-0 w-12 h-12 border-r-4 border-t-4 border-orange-500 shadow-lg shadow-orange-500/50"></div>
                      <div className="absolute bottom-0 left-0 w-12 h-12 border-l-4 border-b-4 border-orange-500 shadow-lg shadow-orange-500/50"></div>
                      <div className="absolute bottom-0 right-0 w-12 h-12 border-r-4 border-b-4 border-orange-500 shadow-lg shadow-orange-500/50"></div>
                    </div>
                    
                    {/* Decorative Accent Lines - Orange */}
                    <div className="absolute top-1/2 left-0 w-2 h-24 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-1/2 shadow-lg shadow-orange-500/50"></div>
                    <div className="absolute top-1/2 right-0 w-2 h-24 bg-gradient-to-b from-orange-500 to-orange-600 rounded-l-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-1/2 shadow-lg shadow-orange-500/50"></div>
                    
                    {/* Shine Effect with Orange Tint */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-200/30 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Accent Elements - Orange */}
            <div className="absolute -top-3 -left-3 w-6 h-6 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-lg shadow-orange-500/50"></div>
            <div className="absolute -bottom-3 -right-3 w-5 h-5 bg-orange-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 shadow-lg shadow-orange-600/50"></div>
            <div className="absolute top-1/2 -right-3 w-3 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-l-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 transform -translate-y-1/2"></div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default LSFHero
