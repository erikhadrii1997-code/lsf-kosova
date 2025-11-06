'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

const Gallery = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [filter, setFilter] = useState<string>('all')

  const categories = ['all', 'lsf', 'industrial', 'residential', 'mobile']

  const images = [
    { id: 1, src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/14.png', category: 'lsf', title: 'LSF Construction' },
    { id: 2, src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/13.png', category: 'industrial', title: 'Industrial Building' },
    { id: 3, src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/10-1.png', category: 'residential', title: 'Residential Home' },
    { id: 4, src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/9-1.png', category: 'mobile', title: 'Mobile Home' },
    { id: 5, src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/14.png', category: 'lsf', title: 'LSF Structure' },
    { id: 6, src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/13.png', category: 'industrial', title: 'Warehouse' },
    { id: 7, src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/10-1.png', category: 'residential', title: 'Modern Home' },
    { id: 8, src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/9-1.png', category: 'mobile', title: 'Mobile Structure' },
    { id: 9, src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/14.png', category: 'lsf', title: 'LSF Frame' },
    { id: 10, src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/13.png', category: 'industrial', title: 'Factory' },
    { id: 11, src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/10-1.png', category: 'residential', title: 'Villa' },
    { id: 12, src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/9-1.png', category: 'mobile', title: 'Portable Home' },
  ]

  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.category === filter)

  const selectedImageData = selectedImage !== null ? filteredImages[selectedImage] : null

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + filteredImages.length) % filteredImages.length)
    }
  }

  return (
    <section id="gallery" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800 to-dark-900"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header - Premium White Frame Design */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 relative group"
        >
          {/* Outer Glow Effect */}
          <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
          
          {/* Main White Frame */}
          <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 p-6 md:p-8 group-hover:border-orange-300 transition-all duration-500 max-w-5xl mx-auto">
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
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full text-orange-600 text-sm font-bold mb-6 border border-orange-300"
                >
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                  Galeria
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                </motion.span>
                
                {/* Title */}
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6"
                >
                  Projektet <span className="text-orange-600">Tona</span>
                </motion.h2>
                
                {/* Divider */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto mb-6"
                ></motion.div>
                
                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-lg md:text-xl lg:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-semibold"
                >
                  Shikoni disa nga projektet tona më të suksesshme dhe të realizuara me teknologjinë <span className="text-orange-600 font-bold">Light Steel Framing</span>
                </motion.p>
              </div>
            </div>
            
            {/* Accent Line */}
            <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
          </div>
        </motion.div>

        {/* Filter Buttons - White and Orange Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative group mb-16"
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
            
            {/* Filter Buttons Container */}
            <div className="relative z-10">
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-orange-100/50 shadow-inner">
                <div className="flex flex-wrap justify-center gap-4">
                  {categories.map((category, index) => (
                    <motion.button
                      key={category}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setFilter(category)
                        setSelectedImage(null)
                      }}
                      className={`relative px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
                        filter === category
                          ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-xl shadow-orange-500/50 border-2 border-orange-400'
                          : 'bg-white text-gray-700 hover:text-orange-600 hover:bg-orange-50 border-2 border-orange-200 hover:border-orange-400'
                      }`}
                    >
                      {filter === category && (
                        <motion.div
                          layoutId="activeFilter"
                          className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2">
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                        {filter === category && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-2 h-2 bg-white rounded-full"
                          />
                        )}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Accent Line */}
            <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -12, scale: 1.03 }}
                className="group relative cursor-pointer"
                onClick={() => setSelectedImage(index)}
              >
                {/* Premium White Frame with Orange Accents */}
                <div className="relative">
                  {/* Outer Glow Effect with Orange */}
                  <div className="absolute -inset-2 bg-gradient-to-br from-orange-500/30 via-orange-600/20 to-orange-500/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Main Frame Container */}
                  <div className="relative transform group-hover:scale-[1.02] transition-all duration-500">
                    {/* Premium White Frame with Orange Border */}
                    <div className="relative bg-gradient-to-br from-white via-gray-50 to-white rounded-3xl p-2 shadow-2xl border-4 border-orange-200 group-hover:border-orange-400 transition-all duration-500">
                      {/* Inner Frame with Orange Accent */}
                      <div className="relative bg-gradient-to-br from-gray-100 to-white rounded-2xl p-1 border-2 border-orange-100/50 group-hover:border-orange-200/50 transition-all duration-500">
                        {/* Photo Container */}
                        <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
                          <div className="relative h-64 overflow-hidden">
                            <Image
                              src={image.src}
                              alt={image.title}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                            
                            {/* Gradient Overlay with Orange Tint */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-orange-900/10 to-transparent"></div>
                            
                            {/* Animated Border Glow - Orange */}
                            <div className="absolute inset-0 border-2 border-orange-500/0 group-hover:border-orange-500/70 rounded-xl transition-all duration-500"></div>
                            
                            {/* Professional Corner Brackets - Orange */}
                            <div className="absolute inset-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                              <div className="absolute top-0 left-0 w-8 h-8 border-l-3 border-t-3 border-orange-500 shadow-lg shadow-orange-500/50"></div>
                              <div className="absolute top-0 right-0 w-8 h-8 border-r-3 border-t-3 border-orange-500 shadow-lg shadow-orange-500/50"></div>
                              <div className="absolute bottom-0 left-0 w-8 h-8 border-l-3 border-b-3 border-orange-500 shadow-lg shadow-orange-500/50"></div>
                              <div className="absolute bottom-0 right-0 w-8 h-8 border-r-3 border-b-3 border-orange-500 shadow-lg shadow-orange-500/50"></div>
                            </div>
                            
                            {/* Title Card - Orange Gradient */}
                            <div className="absolute inset-x-0 bottom-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                              <div className="bg-gradient-to-r from-orange-500/95 to-orange-600/95 backdrop-blur-md rounded-xl p-3 border-2 border-orange-400/40 shadow-2xl">
                                <h3 className="text-white font-bold text-base mb-1">{image.title}</h3>
                                <div className="flex items-center text-white/90">
                                  <ZoomIn className="h-3 w-3 mr-2" />
                                  <span className="text-xs font-medium">Kliko për më shumë</span>
                                </div>
                              </div>
                            </div>
                            
                            {/* Zoom Icon Badge - Orange Gradient */}
                            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-xl border-2 border-orange-400/30">
                                <ZoomIn className="h-5 w-5 text-white" />
                              </div>
                            </div>
                            
                            {/* Decorative Accent Lines - Orange */}
                            <div className="absolute top-1/2 left-0 w-1.5 h-16 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-1/2 shadow-lg shadow-orange-500/50"></div>
                            <div className="absolute top-1/2 right-0 w-1.5 h-16 bg-gradient-to-b from-orange-500 to-orange-600 rounded-l-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-1/2 shadow-lg shadow-orange-500/50"></div>
                            
                            {/* Shine Effect with Orange Tint */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-200/30 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Floating Accent Elements - Orange */}
                    <div className="absolute -top-2 -left-2 w-4 h-4 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-lg shadow-orange-500/50"></div>
                    <div className="absolute -bottom-2 -right-2 w-3 h-3 bg-orange-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 shadow-lg shadow-orange-600/50"></div>
                    <div className="absolute -top-2 -right-2 w-2 h-2 bg-orange-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 shadow-md shadow-orange-400/50"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && selectedImageData && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm"
              onClick={() => setSelectedImage(null)}
            />
            
            {/* Main Modal Container */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 pointer-events-none overflow-y-auto"
              onClick={() => setSelectedImage(null)}
            >
              {/* Close Button - Black */}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.2 }}
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedImage(null)
                }}
                className="absolute top-6 right-6 z-[60] pointer-events-auto w-12 h-12 bg-black/80 backdrop-blur-md text-white rounded-full border-2 border-black/50 hover:bg-black hover:border-black transition-all duration-300 flex items-center justify-center shadow-xl group"
                aria-label="Close"
              >
                <X className="h-6 w-6 group-hover:rotate-90 transition-transform duration-300" />
              </motion.button>

              {/* Navigation Buttons - Black */}
              {filteredImages.length > 1 && (
                <>
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: 0.3 }}
                    onClick={(e) => {
                      e.stopPropagation()
                      prevImage()
                    }}
                    className="absolute left-6 z-[60] pointer-events-auto w-14 h-14 bg-black/80 backdrop-blur-md text-white rounded-full border-2 border-black/50 hover:bg-black hover:border-black transition-all duration-300 flex items-center justify-center shadow-xl group"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="h-7 w-7 group-hover:-translate-x-1 transition-transform duration-300" />
                  </motion.button>
                  <motion.button
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: 0.3 }}
                    onClick={(e) => {
                      e.stopPropagation()
                      nextImage()
                    }}
                    className="absolute right-6 z-[60] pointer-events-auto w-14 h-14 bg-black/80 backdrop-blur-md text-white rounded-full border-2 border-black/50 hover:bg-black hover:border-black transition-all duration-300 flex items-center justify-center shadow-xl group"
                    aria-label="Next"
                  >
                    <ChevronRight className="h-7 w-7 group-hover:translate-x-1 transition-transform duration-300" />
                  </motion.button>
                </>
              )}

              {/* Image Container */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 50 }}
                transition={{ type: "spring", damping: 25, stiffness: 300, delay: 0.1 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-7xl w-full max-h-[95vh] relative pointer-events-auto overflow-y-auto"
              >
                {/* Professional White Frame with Orange Accents for Lightbox */}
                <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 overflow-hidden">
                  {/* Outer Glow - Orange */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/20 to-orange-600/20 rounded-3xl blur-xl opacity-50"></div>
                  
                  {/* Main Container */}
                  <div className="relative bg-white rounded-3xl p-4 md:p-6">
                    {/* Photo Container */}
                    <div className="relative rounded-2xl overflow-hidden bg-gray-100">
                      <div className="relative w-full h-[60vh] sm:h-[65vh] md:h-[70vh] lg:h-[75vh] border-4 border-orange-200 rounded-2xl overflow-hidden">
                        <Image
                          src={selectedImageData.src}
                          alt={selectedImageData.title}
                          fill
                          className="object-contain"
                          sizes="(max-width: 768px) 100vw, 90vw"
                          priority
                        />
                        
                        {/* Orange Corner Brackets */}
                        <div className="absolute inset-4">
                          <div className="absolute top-0 left-0 w-12 h-12 border-l-4 border-t-4 border-orange-500 shadow-lg"></div>
                          <div className="absolute top-0 right-0 w-12 h-12 border-r-4 border-t-4 border-orange-500 shadow-lg"></div>
                          <div className="absolute bottom-0 left-0 w-12 h-12 border-l-4 border-b-4 border-orange-500 shadow-lg"></div>
                          <div className="absolute bottom-0 right-0 w-12 h-12 border-r-4 border-b-4 border-orange-500 shadow-lg"></div>
                        </div>
                        
                        {/* Decorative Accents - Orange */}
                        <div className="absolute top-6 left-6 w-3 h-16 bg-gradient-to-b from-orange-500 to-orange-600 rounded-full opacity-60"></div>
                        <div className="absolute bottom-6 right-6 w-3 h-16 bg-gradient-to-t from-orange-500 to-orange-600 rounded-full opacity-60"></div>
                      </div>
                    </div>
                    
                    {/* Title Section */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="mt-4 md:mt-6 bg-gradient-to-r from-gray-50 to-white rounded-2xl p-4 md:p-6 border-2 border-orange-200 shadow-lg"
                    >
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div>
                          <h3 className="text-gray-900 text-2xl md:text-3xl font-bold mb-2">
                            {selectedImageData.title}
                          </h3>
                          <p className="text-gray-600 text-lg">
                            Imazh <span className="font-bold text-orange-600">{selectedImage + 1}</span> nga{' '}
                            <span className="font-bold text-orange-600">{filteredImages.length}</span>
                          </p>
                        </div>
                        
                        {/* Category Badge - Orange */}
                        <div className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full text-sm font-bold shadow-lg">
                          {selectedImageData.category.charAt(0).toUpperCase() + selectedImageData.category.slice(1)}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Decorative Side Accents - Orange */}
                  <div className="absolute -left-3 top-1/2 w-3 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-full transform -translate-y-1/2 opacity-60"></div>
                  <div className="absolute -right-3 bottom-1/4 w-3 h-24 bg-gradient-to-t from-orange-500 to-orange-600 rounded-full opacity-60"></div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Gallery

