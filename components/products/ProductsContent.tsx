'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Home, Truck, Factory, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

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
      image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/9-1-900x600.png',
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
      image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/13-900x600.png',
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
      image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/industrial-agricultural-warehouses-farms-on-light-structure-781x521.jpg',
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
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}
              >
                {/* Image Section - Separated */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 1 ? 50 : -50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.1 }}
                  className="flex-1 w-full group"
                >
                  <div className="relative">
                    {/* Outer Glow Effect */}
                    <div className={`absolute -inset-4 bg-gradient-to-br ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'from-orange-500/30 via-orange-600/20 to-orange-500/30' : 'from-primary-500/30 via-primary-600/20 to-primary-500/30'} rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                    
                    {/* Main Frame Container */}
                    <div className="relative transform group-hover:scale-[1.02] transition-all duration-500">
                      {/* Premium Frame with Gradient Border */}
                      <div className={`relative bg-gradient-to-br from-white via-gray-50 to-white rounded-3xl p-2 shadow-2xl border-4 ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'border-orange-200 group-hover:border-orange-300' : 'border-gray-100 group-hover:border-primary-300'} transition-all duration-500`}>
                        {/* Inner Frame */}
                        <div className="relative bg-gradient-to-br from-gray-100 to-white rounded-2xl p-1">
                          {/* Photo Container */}
                          <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
                            <div className="relative h-80 overflow-hidden">
                              <Image
                                src={product.image}
                                alt={product.title}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                              />
                              
                              {/* Gradient Overlay */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                              
                              {/* Animated Border Glow */}
                              <div className={`absolute inset-0 border-2 ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'border-orange-500/0 group-hover:border-orange-500/60' : 'border-primary-500/0 group-hover:border-primary-500/60'} rounded-xl transition-all duration-500`}></div>
                              
                              {/* Professional Corner Brackets */}
                              <div className="absolute inset-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className={`absolute top-0 left-0 w-10 h-10 border-l-3 border-t-3 ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'border-orange-500' : 'border-white'} shadow-lg`}></div>
                                <div className={`absolute top-0 right-0 w-10 h-10 border-r-3 border-t-3 ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'border-orange-500' : 'border-white'} shadow-lg`}></div>
                                <div className={`absolute bottom-0 left-0 w-10 h-10 border-l-3 border-b-3 ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'border-orange-500' : 'border-white'} shadow-lg`}></div>
                                <div className={`absolute bottom-0 right-0 w-10 h-10 border-r-3 border-b-3 ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'border-orange-500' : 'border-white'} shadow-lg`}></div>
                              </div>
                              
                              {/* Icon Badge */}
                              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                                <div className={`w-14 h-14 bg-gradient-to-br ${product.color} rounded-xl flex items-center justify-center shadow-xl border-2 ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'border-orange-400/30' : 'border-white/20'}`}>
                                  <ProductIcon className="h-7 w-7 text-white" />
                                </div>
                              </div>
                              
                              {/* Decorative Accent Lines */}
                              <div className={`absolute top-1/2 left-0 w-2 h-20 bg-gradient-to-b ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'from-orange-500 to-orange-600' : 'from-primary-500 to-primary-600'} rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-1/2`}></div>
                              <div className={`absolute top-1/2 right-0 w-2 h-20 bg-gradient-to-b ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'from-orange-500 to-orange-600' : 'from-primary-500 to-primary-600'} rounded-l-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-1/2`}></div>
                              
                              {/* Shine Effect */}
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Floating Accent Elements */}
                      <div className={`absolute -top-3 -left-3 w-6 h-6 ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'bg-orange-500' : 'bg-primary-500'} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-lg ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'shadow-orange-500/50' : 'shadow-primary-500/50'}`}></div>
                      <div className={`absolute -bottom-3 -right-3 w-5 h-5 ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'bg-orange-600' : 'bg-primary-600'} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 shadow-lg ${product.title === 'Shtëpi Vikendi' || product.title === 'Shtëpi Mobile' ? 'shadow-orange-600/50' : 'shadow-primary-600/50'}`}></div>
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

