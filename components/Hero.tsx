'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Play, CheckCircle } from 'lucide-react'
import Link from 'next/link'

const Hero = () => {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900/90 via-dark-900/70 to-dark-900 z-10"></div>

      {/* Animated Grid */}
      <div className="absolute inset-0 z-10 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 102, 0, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 102, 0, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            animation: 'gridMove 20s linear infinite',
          }}
        />
      </div>

      {/* Floating Background Elements */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 right-20 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-30 container mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Main Content */}
            <motion.div
              variants={itemVariants}
              className="text-center lg:text-left"
            >
              {/* Main Heading - Premium White Frame Design */}
              <motion.div
                variants={itemVariants}
                className="mb-6 relative group"
              >
                {/* Outer Glow Effect */}
                <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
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
                      {/* Accent Line */}
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-orange-600 rounded-full opacity-70 transform -translate-x-6"></div>
                      
                      <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight pl-4 relative" style={{ fontFamily: 'var(--font-poppins), sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}>
                        <motion.span
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.6 }}
                          className="inline text-gray-900"
                        >
                          Ndërtojmë{' '}
                        </motion.span>
                        <motion.span
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.6, delay: 0.15 }}
                          className="inline text-orange-600"
                        >
                          Të Ardhmen Tuaj
                        </motion.span>
                      </h1>
                      
                      {/* Decorative Underline */}
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="h-2 bg-gradient-to-r from-transparent via-orange-500 to-transparent rounded-full mt-4 max-w-md"
                      />
                    </div>
                  </div>
                  
                  {/* Accent Line */}
                  <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
                </div>
              </motion.div>

              {/* Description - White Frame Design */}
              <motion.div
          variants={itemVariants}
                className="mb-10 relative group"
              >
                {/* Outer Glow Effect */}
                <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Main White Frame */}
                <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 p-6 md:p-8 group-hover:border-orange-300 transition-all duration-500">
                  {/* Decorative Corner Elements */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-orange-500/30 rounded-tl-lg"></div>
                  <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-orange-500/30 rounded-tr-lg"></div>
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-orange-500/30 rounded-bl-lg"></div>
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-orange-500/30 rounded-br-lg"></div>
                  
                  {/* Text Content */}
                  <div className="relative z-10">
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-orange-100/50 shadow-inner">
                      <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                        Zgjidhje moderne dhe të qëndrueshme për ndërtimin e shtëpive, objekteve industriale dhe strukturave me teknologjinë e fundit të Light Steel Framing.
                      </p>
                    </div>
                  </div>
                  
                  {/* Accent Line */}
                  <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
                </div>
              </motion.div>

              {/* Features List - White Frame Design */}
              <motion.div
          variants={itemVariants}
                className="mb-10 relative group"
              >
                {/* Outer Glow Effect */}
                <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Main White Frame */}
                <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 p-6 md:p-8 group-hover:border-orange-300 transition-all duration-500">
                  {/* Decorative Corner Elements */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-orange-500/30 rounded-tl-lg"></div>
                  <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-orange-500/30 rounded-tr-lg"></div>
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-orange-500/30 rounded-bl-lg"></div>
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-orange-500/30 rounded-br-lg"></div>
                  
                  {/* Features Content */}
                  <div className="relative z-10">
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-orange-100/50 shadow-inner">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-center lg:justify-start">
                        <div className="flex items-center gap-2 text-gray-700">
                          <CheckCircle className="h-5 w-5 text-orange-600 flex-shrink-0" />
                          <span className="text-sm md:text-base font-medium">Ndërtim i Shpejtë</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-700">
                          <CheckCircle className="h-5 w-5 text-orange-600 flex-shrink-0" />
                          <span className="text-sm md:text-base font-medium">Cilësi e Lartë</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-700">
                          <CheckCircle className="h-5 w-5 text-orange-600 flex-shrink-0" />
                          <span className="text-sm md:text-base font-medium">Çmim Konkurrues</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Accent Line */}
                  <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
                </div>
              </motion.div>

              {/* CTA Buttons - Light Blue and Orange */}
        <motion.div
          variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
        >
          <Link
            href="/about"
                  className="px-8 py-4 bg-white rounded-xl font-bold text-base border-4 border-orange-200 flex items-center justify-center text-orange-600"
          >
              Rreth Nesh
                  <ArrowRight className="ml-2 h-5 w-5" />
          </Link>

                <a
                  href="https://www.youtube.com/watch?v=NMZ1GCNC7Yk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-white rounded-xl font-bold text-base border-4 border-orange-200 flex items-center justify-center text-orange-600"
          >
            <Play className="mr-2 h-5 w-5" />
            Shiko Projektet
                </a>
              </motion.div>

              {/* Stats - White Frame Design */}
              <motion.div
                variants={itemVariants}
                className="mt-12 relative group"
              >
                {/* Outer Glow Effect */}
                <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Main White Frame */}
                <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 p-6 md:p-8 group-hover:border-orange-300 transition-all duration-500">
                  {/* Decorative Corner Elements */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-orange-500/30 rounded-tl-lg"></div>
                  <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-orange-500/30 rounded-tr-lg"></div>
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-orange-500/30 rounded-bl-lg"></div>
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-orange-500/30 rounded-br-lg"></div>
                  
                  {/* Stats Content */}
                  <div className="relative z-10">
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-orange-100/50 shadow-inner">
                      <div className="grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
                        <div className="text-center lg:text-left">
                          <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-1">10+</div>
                          <div className="text-xs md:text-sm text-gray-600 font-medium">Vjet Përvojë</div>
                        </div>
                        <div className="text-center lg:text-left">
                          <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-1">50+</div>
                          <div className="text-xs md:text-sm text-gray-600 font-medium">Projekte</div>
                        </div>
                        <div className="text-center lg:text-left">
                          <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-1">100%</div>
                          <div className="text-xs md:text-sm text-gray-600 font-medium">Kënaqësi</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Accent Line */}
                  <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - Visual Card */}
            <motion.div
              variants={itemVariants}
              className="relative hidden lg:block"
            >
              <div className="relative">
                {/* Main Card - White with Orange Accents */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="relative bg-white rounded-3xl p-8 border-4 border-orange-200 shadow-2xl"
                >
                  {/* Decorative Corner Elements */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-orange-500/30 rounded-tl-lg"></div>
                  <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-orange-500/30 rounded-tr-lg"></div>
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-orange-500/30 rounded-bl-lg"></div>
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-orange-500/30 rounded-br-lg"></div>

                  {/* Card Header */}
                  <div className="flex items-center gap-4 mb-6 relative z-10">
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                      <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-gray-900 font-bold text-lg">LSF Technology</div>
                      <div className="text-gray-600 text-sm">Light Steel Framing System</div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent mb-6 rounded-full"></div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
                    <div className="bg-gradient-to-br from-orange-50 to-white rounded-xl p-4 border-2 border-orange-200 hover:border-orange-400 transition-all duration-300 shadow-md">
                      <div className="text-orange-600 text-3xl font-bold mb-1">40%</div>
                      <div className="text-gray-600 text-xs font-semibold">Më Shpejtë</div>
                    </div>
                    <div className="bg-gradient-to-br from-orange-50 to-white rounded-xl p-4 border-2 border-orange-200 hover:border-orange-400 transition-all duration-300 shadow-md">
                      <div className="text-orange-600 text-3xl font-bold mb-1">30%</div>
                      <div className="text-gray-600 text-xs font-semibold">Më E Lirë</div>
                    </div>
                  </div>

                  {/* Benefits List */}
                  <div className="space-y-3 relative z-10">
                    <div className="flex items-center gap-3 text-gray-700">
                      <CheckCircle className="h-5 w-5 text-orange-600 flex-shrink-0" />
                      <span className="text-sm font-medium">Efikasitet Energetik</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <CheckCircle className="h-5 w-5 text-orange-600 flex-shrink-0" />
                      <span className="text-sm font-medium">Qëndrueshmëri</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <CheckCircle className="h-5 w-5 text-orange-600 flex-shrink-0" />
                      <span className="text-sm font-medium">Montim i Shpejtë</span>
                    </div>
                  </div>

                  {/* Accent Line */}
                  <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 transform -translate-y-1/2"></div>
                </motion.div>

                {/* Floating Accent Elements - Orange */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="absolute -top-6 -right-6 w-24 h-24 bg-orange-500/30 rounded-full blur-2xl"
                ></motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="absolute -bottom-6 -left-6 w-32 h-32 bg-orange-600/30 rounded-full blur-2xl"
                ></motion.div>
              </div>
        </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
