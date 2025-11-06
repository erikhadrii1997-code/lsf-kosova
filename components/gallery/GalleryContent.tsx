'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ZoomIn, X } from 'lucide-react'
import Image from 'next/image'

interface GalleryImage {
  id: number
  src: string
  alt: string
  category: string
  title?: string
}

const GalleryContent = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)
  const [filter, setFilter] = useState<string>('all')
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const galleryImages: GalleryImage[] = [
    {
      id: 1,
      src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/2302ac61-f065-4553-97f0-212f6007806b_image_large.jpg',
      alt: 'LSF Construction Project',
      category: 'construction',
      title: 'Projekt i ri ndërtimi',
    },
    {
      id: 2,
      src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/11.png',
      alt: 'LSF Building Structure',
      category: 'construction',
      title: 'Strukturë e re',
    },
    {
      id: 3,
      src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/fotolsf1.jpg',
      alt: 'LSF Frame Detail',
      category: 'construction',
      title: 'Detaj strukturë',
    },
    {
      id: 4,
      src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/viber_image_2023-01-05_11-45-08-469.jpg',
      alt: 'LSF Construction Site',
      category: 'construction',
      title: 'Vendndodhje ndërtimi',
    },
    {
      id: 5,
      src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/6.png',
      alt: 'LSF Construction',
      category: 'construction',
      title: 'Ndërtim LSF',
    },
    {
      id: 6,
      src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/fotolsf2.jpg',
      alt: 'LSF Building Project',
      category: 'construction',
      title: 'Projekt ndërtimi',
    },
    {
      id: 7,
      src: 'https://lsf-kosova.com/wp-content/uploads/2023/02/4.png',
      alt: 'LSF Structure',
      category: 'construction',
      title: 'Strukturë LSF',
    },
    {
      id: 8,
      src: 'https://lsf-kosova.com/wp-content/uploads/2023/02/5.png',
      alt: 'LSF Construction Detail',
      category: 'construction',
      title: 'Detaj ndërtimi',
    },
    {
      id: 9,
      src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/4.png',
      alt: 'LSF Building',
      category: 'construction',
      title: 'Ndërtim modern',
    },
    {
      id: 10,
      src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/2.png',
      alt: 'LSF Frame',
      category: 'construction',
      title: 'Kornizë LSF',
    },
    {
      id: 11,
      src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/light-gauge-1yromq54t1ehdaj3bfbj4xhecmwagplz0mvbdjo76exy.jpg',
      alt: 'Light Gauge Steel',
      category: 'construction',
      title: 'Çelik i lehtë',
    },
    {
      id: 12,
      src: 'https://lsf-kosova.com/wp-content/uploads/2023/01/8.png',
      alt: 'LSF Project',
      category: 'construction',
      title: 'Projekt i përfunduar',
    },
  ]

  const categories = [
    { id: 'all', name: 'Të gjitha' },
    { id: 'construction', name: 'Ndërtim' },
    { id: 'industrial', name: 'Industrial' },
    { id: 'residential', name: 'Rezidenciale' },
  ]

  const filteredImages =
    filter === 'all'
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900"></div>

      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Filter Buttons - Premium White and Orange Design */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 relative group"
        >
          {/* Outer Glow Effect */}
          <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
          
          {/* Main White Frame Container */}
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
                      key={category.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setFilter(category.id)}
                      className={`relative px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
                        filter === category.id
                          ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-xl shadow-orange-500/50 border-2 border-orange-400'
                          : 'bg-white text-gray-700 hover:text-orange-600 hover:bg-orange-50 border-2 border-orange-200 hover:border-orange-400'
                      }`}
                    >
                      {filter === category.id && (
                        <motion.div
                          layoutId="activeFilter"
                          className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2">
                        {category.name}
                        {filter === category.id && (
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
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="wait">
            {filteredImages.map((image) => (
              <motion.div
                key={image.id}
                variants={itemVariants}
                layout
                className="group relative cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                {/* Premium White Frame Container with Orange Accents */}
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
                          <div className="relative aspect-square overflow-hidden">
                            <Image
                              src={image.src}
                              alt={image.alt}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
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
                            
                            {/* Zoom Icon Badge - Orange Gradient */}
                            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-xl border-2 border-orange-400/30">
                                <ZoomIn className="h-5 w-5 text-white" />
                              </div>
                            </div>
                            
                            {/* Decorative Accent Lines - Orange */}
                            <div className="absolute top-1/2 left-0 w-1.5 h-16 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-1/2 shadow-lg shadow-orange-500/50"></div>
                            <div className="absolute top-1/2 right-0 w-1.5 h-16 bg-gradient-to-b from-orange-500 to-orange-600 rounded-l-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-1/2 shadow-lg shadow-orange-500/50"></div>
                            
                            {/* Title Card - Orange Gradient */}
                            {image.title && (
                              <div className="absolute inset-x-0 bottom-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                                <div className="bg-gradient-to-r from-orange-500/95 to-orange-600/95 backdrop-blur-md rounded-xl p-3 border-2 border-orange-400/40 shadow-2xl">
                                  <p className="text-white font-bold text-sm text-center">{image.title}</p>
                                </div>
                              </div>
                            )}
                            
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

        {/* Empty State */}
        {filteredImages.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-gray-400 text-xl">Nuk ka imazhe për këtë kategori.</p>
          </motion.div>
        )}
      </div>

      {/* Lightbox Modal with Improved Sizing */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-black/95 backdrop-blur-sm overflow-y-auto"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-6xl my-8 flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button with Orange Accent */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 p-2 sm:p-3 bg-black text-white rounded-full hover:bg-orange-600 hover:text-white hover:border-orange-400 border-2 border-black/80 transition-all duration-300 shadow-xl"
              >
                <X className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>

              {/* Premium White Frame for Lightbox Image */}
              <div className="relative w-full flex items-center justify-center">
                {/* Outer Glow */}
                <div className="absolute -inset-1 sm:-inset-2 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl"></div>
                
                {/* Main Frame */}
                <div className="relative bg-gradient-to-br from-white via-gray-50 to-white rounded-2xl sm:rounded-3xl p-2 sm:p-4 shadow-2xl border-4 border-orange-200 w-full">
                  {/* Inner Frame */}
                  <div className="relative bg-gradient-to-br from-gray-100 to-white rounded-xl sm:rounded-2xl p-1 sm:p-2 border-2 border-orange-100/50">
                    {/* Image Container */}
                    <div className="relative rounded-lg sm:rounded-xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
                      <div className="relative w-full" style={{ aspectRatio: 'auto', maxHeight: 'calc(100vh - 200px)', minHeight: '300px' }}>
                        <div className="relative w-full h-full flex items-center justify-center">
                          <Image
                            src={selectedImage.src}
                            alt={selectedImage.alt}
                            width={1200}
                            height={800}
                            className="object-contain w-full h-full max-w-full max-h-full"
                            sizes="(max-width: 768px) 95vw, (max-width: 1200px) 90vw, 1200px"
                            style={{ objectFit: 'contain' }}
                          />
                        </div>
                        
                        {/* Orange Corner Brackets */}
                        <div className="absolute inset-2 sm:inset-4">
                          <div className="absolute top-0 left-0 w-8 h-8 sm:w-12 sm:h-12 border-l-3 sm:border-l-4 border-t-3 sm:border-t-4 border-orange-500 shadow-lg"></div>
                          <div className="absolute top-0 right-0 w-8 h-8 sm:w-12 sm:h-12 border-r-3 sm:border-r-4 border-t-3 sm:border-t-4 border-orange-500 shadow-lg"></div>
                          <div className="absolute bottom-0 left-0 w-8 h-8 sm:w-12 sm:h-12 border-l-3 sm:border-l-4 border-b-3 sm:border-b-4 border-orange-500 shadow-lg"></div>
                          <div className="absolute bottom-0 right-0 w-8 h-8 sm:w-12 sm:h-12 border-r-3 sm:border-r-4 border-b-3 sm:border-b-4 border-orange-500 shadow-lg"></div>
                        </div>
                        
                        {/* Decorative Accent Lines */}
                        <div className="absolute top-4 left-0 w-1.5 sm:w-2 h-16 sm:h-24 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60"></div>
                        <div className="absolute bottom-4 right-0 w-1.5 sm:w-2 h-16 sm:h-24 bg-gradient-to-t from-orange-500 to-orange-600 rounded-l-full opacity-60"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Image Info with Orange Accent */}
              {selectedImage.title && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-4 sm:mt-6 w-full max-w-4xl"
                >
                  <div className="bg-gradient-to-r from-orange-500/95 to-orange-600/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-orange-400/40 shadow-2xl">
                    <h3 className="text-white text-lg sm:text-2xl md:text-3xl font-bold mb-2 text-center">{selectedImage.title}</h3>
                    <p className="text-white/90 text-sm sm:text-base text-center">{selectedImage.alt}</p>
                  </div>
                </motion.div>
              )}

              {/* Navigation Hint */}
              <div className="absolute bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 px-3 sm:px-4 py-1.5 sm:py-2 glass rounded-lg border border-orange-500/30">
                <p className="text-white/80 text-xs sm:text-sm">Kliko jashtë për ta mbyllur</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default GalleryContent

