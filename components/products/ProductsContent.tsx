'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Home, Truck, Factory, ArrowRight } from 'lucide-react'
import Link from 'next/link'


const ProductsContent = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const products = [
    {
      icon: Home,
      title: 'Shtëpi Vikendi',
      description:
        'Shtëpi moderne dhe komode për pushime, të dizajnuara me teknologjinë Light Steel Framing për komfort maksimal dhe qëndrueshmëri.',
  // image removed
      link: '/shtepi-vikendi',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/20',
    },
    {
      icon: Truck,
      title: 'Shtëpi Mobile',
      description:
        'Shtëpi mobile të përshtatshme për çdo vend, të lehta për transportim dhe montim, ideale për zgjidhje fleksibël të strehimit.',
  // image removed
      link: '/shtepi-mobile',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/20',
    },
    {
      icon: Factory,
      title: 'Objekte Industriale',
      description:
        'Halla dhe objekte industriale të mëdha, të ndërtuara me teknologjinë e Light Steel Framing për qëndrueshmëri dhe funksionalitet.',
  // image removed
      link: '/objekte-industriale',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/20',
    },
  ]

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-800"></div>

      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header Section - Premium White Frame Design */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 relative group max-w-5xl mx-auto"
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
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full text-orange-600 text-sm font-bold mb-6 border border-orange-300"
                >
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                  Zgjidhje inovative
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                </motion.span>
                
                {/* Heading */}
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6"
                >
                  Zgjidhje <span className="text-orange-600">Kompletë</span>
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
                  Ofertojmë një gamë të gjerë produktesh për të plotësuar nevojat e ndryshme të ndërtimit
                </motion.p>
              </div>
            </div>
            
            {/* Accent Line */}
            <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
          </div>
        </motion.div>

        {/* Separator Line */}
        <div className="mb-20 flex items-center justify-center">
          <div className="w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent"></div>
        </div>

        {/* Products Grid - Separated Photos and Cards */}
        <div className="space-y-16">
          {products.map((product, index) => {
            const ProductIcon = product.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="w-full"
              >
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 1 ? -30 : 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.1 }}
                  className="flex-1 w-full relative group"
                >
                  {/* Outer Glow Effect */}
                  <div className={`absolute -inset-4 bg-gradient-to-br ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'from-orange-500/20 via-orange-600/10 to-orange-500/20' : 'from-primary-500/20 via-primary-600/10 to-primary-500/20'} rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  
                  {/* Main White Frame */}
                  <div className={`relative bg-white rounded-3xl shadow-2xl border-4 ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'border-orange-100 group-hover:border-orange-200' : 'border-gray-100 group-hover:border-primary-200'} p-6 md:p-8 transition-all duration-500`}>
                    {/* Decorative Corner Elements */}
                    <div className={`absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'border-orange-500/30' : 'border-primary-500/30'} rounded-tl-lg`}></div>
                    <div className={`absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'border-orange-500/30' : 'border-primary-500/30'} rounded-tr-lg`}></div>
                    <div className={`absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'border-orange-500/30' : 'border-primary-500/30'} rounded-bl-lg`}></div>
                    <div className={`absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'border-orange-500/30' : 'border-primary-500/30'} rounded-br-lg`}></div>
                    
                    {/* Content */}
                    <div className="relative z-10">
                      {/* Header */}
                      <div className="mb-6">
                        <div className="inline-flex items-center gap-3 mb-4">
                          <div className={`w-16 h-16 bg-gradient-to-br ${product.color} rounded-2xl flex items-center justify-center shadow-xl`}>
                            <ProductIcon className="h-8 w-8 text-white" />
                          </div>
                          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
                            {product.title}
                          </h3>
                        </div>
                        <div className={`w-24 h-1.5 bg-gradient-to-r ${product.color} rounded-full`}></div>
                      </div>
                      
                      {/* Description */}
                      <div className="mb-8">
                        <div className={`bg-gradient-to-br ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'from-orange-50 to-white border-orange-200' : 'from-gray-50 to-white border-gray-200'} rounded-2xl p-6 border-2 shadow-inner`}>
                          <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                            {product.description}
                          </p>
                        </div>
                      </div>
                      
                      {/* CTA Button */}
                      <div className="text-center">
                        <Link
                          href={product.link}
                          className={`inline-flex items-center px-12 py-4 bg-gradient-to-r ${product.color} text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 group/btn shadow-xl`}
                        >
                          <span>Më shumë</span>
                          <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                      
                      {/* Accent Line */}
                      <div className={`absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b ${product.color} rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2`}></div>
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

export default ProductsContent

