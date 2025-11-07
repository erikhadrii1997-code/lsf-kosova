'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Factory, Warehouse, Plane } from 'lucide-react'
import Image from 'next/image'

const IndustrialObjectsContent = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const types = [
    {
      title: 'Fabrika',
      icon: Factory,
      image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/frame-factory-website-900x700.jpg',
      description: 'Ndërtim i fabrikave moderne me teknologjinë Light Steel Framing, duke ofruar hapësira të mëdha dhe qëndrueshmëri të lartë.',
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Depo',
      icon: Warehouse,
      image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/light-gauge-1yromq54t1ehdaj3bfbj4xhecmwagplz0mvbdjo76exy-900x700.jpg',
      description: 'Magazina dhe depo të mëdha për ruajtjen e produkteve, të ndërtuara me teknologji moderne dhe efikase.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      title: 'Hangare',
      icon: Plane,
      image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/download-900x700.jpg',
      description: 'Hangare dhe struktura të mëdha për avionë dhe mjete të tjera, me teknologji të avancuar dhe qëndrueshmëri maksimale.',
      color: 'from-orange-500 to-orange-600',
    },
  ]

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-800"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main Content with Premium White Frame */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center max-w-4xl mx-auto relative group"
        >
          {/* Outer Glow Effect */}
          <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Main White Frame */}
          <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-gray-100 p-6 md:p-8 group-hover:border-orange-200 transition-all duration-500">
            {/* Decorative Corner Elements */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-orange-500/30 rounded-tl-lg"></div>
            <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-orange-500/30 rounded-tr-lg"></div>
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-orange-500/30 rounded-bl-lg"></div>
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-orange-500/30 rounded-br-lg"></div>
            
            {/* Content */}
            <div className="relative z-10">
              {/* Text Container */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 border-2 border-orange-100/50 shadow-inner">
                <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                  Çeliku i lehtë apo <span className="font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-md">Light Steel Framing</span> ju mundëson që përveç shtëpive, të ndërtoni edhe objekte industriale, depo apo fabrika sipas dëshirës suaj.
                </p>
              </div>
            </div>
            
            {/* Accent Line */}
            <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
          </div>
        </motion.div>

        {/* Types - Separated Photos and Cards */}
        <div className="space-y-16">
          {types.map((type, index) => {
            const TypeIcon = type.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}
              >
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 1 ? 40 : -40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.1 }}
                  className="flex-1 w-full"
                >
                  <div className="relative w-full max-w-xl mx-auto">
                    <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/25 via-orange-600/15 to-orange-500/25 rounded-3xl blur-2xl opacity-60" aria-hidden="true"></div>
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border-4 border-orange-200 shadow-2xl bg-gray-100">
                      <Image
                        src={type.image ?? 'https://lsf-kosova.com/wp-content/uploads/2023/01/frame-factory-website-900x700.jpg'}
                        alt={type.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                        priority={index === 0}
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"></div>
                      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-orange-600 border border-orange-300 shadow-lg">
                        {type.title}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Content Card Section - Separated */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 1 ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
                  className="flex-1 w-full relative group"
                >
                  {/* Outer Glow Effect */}
                  <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Main White Frame */}
                  <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-gray-100 p-6 md:p-8 group-hover:border-orange-200 transition-all duration-500">
                    {/* Decorative Corner Elements */}
                    <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-orange-500/30 rounded-tl-lg"></div>
                    <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-orange-500/30 rounded-tr-lg"></div>
                    <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-orange-500/30 rounded-bl-lg"></div>
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-orange-500/30 rounded-br-lg"></div>
                    
                    {/* Content */}
                    <div className="relative z-10">
                      {/* Header */}
                      <div className="mb-6">
                        <div className="inline-flex items-center gap-3 mb-4">
                          <div className={`w-16 h-16 bg-gradient-to-br ${type.color} rounded-2xl flex items-center justify-center shadow-xl`}>
                            <TypeIcon className="h-8 w-8 text-white" />
                          </div>
                          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
                            {type.title}
                          </h3>
                        </div>
                        <div className={`w-24 h-1.5 bg-gradient-to-r ${type.color} rounded-full`}></div>
                      </div>
                      
                      {/* Description */}
                      <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-orange-100/50 shadow-inner">
                        <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                          {type.description}
                        </p>
                      </div>
                      
                      {/* Accent Line */}
                      <div className={`absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b ${type.color} rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2`}></div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default IndustrialObjectsContent
