'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

const MobileHomesContent = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const types = [
    {
      title: '1 dhomë gjumi',
      image: 'https://lsf-kosova.com/wp-content/uploads/2023/02/323338674_879778663163228_7516133667465067854_n-900x700.jpg',
      description: 'Shtëpi pa leje ndërtimi, me teknologji inovative, ndërtim i shpejtë dhe i lirë duke filluar nga 13,500€ për shtëpi me një dhomë gjumi. Hekur i rezistueshëm ndaj lagështisë, korozionit dhe tërmeteve.',
    },
    {
      title: '2 dhoma gjumi',
      image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/14-900x700.png',
      description: 'Shtëpi pa leje ndërtimi, me teknologji inovative, ndërtim i shpejtë dhe i lirë duke filluar nga 13,500€ për shtëpi me një dhomë gjumi. Hekur i rezistueshëm ndaj lagështisë, korozionit dhe tërmeteve.',
    },
    {
      title: 'Loft',
      image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/10-1-900x700.png',
      description: 'Shtëpi pa leje ndërtimi, me teknologji inovative, ndërtim i shpejtë dhe i lirë duke filluar nga 13,500€ për shtëpi me një dhomë gjumi. Hekur i rezistueshëm ndaj lagështisë, korozionit dhe tërmeteve.',
    },
  ]

  return (
    <section className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-800"></div>

      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Description with Premium White Frame */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-4xl mx-auto relative group"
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
                  Shtëpi pa leje ndërtimi, me <span className="font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-md">teknologji inovative</span>, ndërtim i shpejtë dhe i lirë duke filluar nga <span className="font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-md">13,500€</span> për shtëpi me një dhomë gjumi. Hekur i rezistueshëm ndaj lagështisë, korozionit dhe tërmeteve. Shpejtë dhe më lirë se të gjitha metodat tjera të ndërtimit.
                </p>
              </div>
            </div>
            
            {/* Accent Line */}
            <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
          </div>
        </motion.div>

        {/* Types - Separated Photos and Cards */}
        <div className="space-y-16">
          {types.map((type, index) => (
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
                      src={type.image ?? 'https://lsf-kosova.com/wp-content/uploads/2023/01/13-900x600.png'}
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
                      <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        {type.title}
                      </h3>
                      <div className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"></div>
                    </div>
                    
                    {/* Description */}
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-orange-100/50 shadow-inner">
                      <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                        {type.description}
                      </p>
                    </div>
                    
                    {/* Accent Line */}
                    <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MobileHomesContent

