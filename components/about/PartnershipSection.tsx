'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Users, Mail, Phone } from 'lucide-react'
import Image from 'next/image'

const PartnershipSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-800"></div>

      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image with Premium Design */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative group"
          >
            {/* Outer Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-br from-primary-500/30 via-primary-600/20 to-primary-500/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Main Frame Container */}
            <div className="relative transform group-hover:scale-[1.02] transition-all duration-500">
              {/* Premium Frame with Gradient Border */}
              <div className="relative bg-gradient-to-br from-white via-gray-50 to-white rounded-3xl p-2 shadow-2xl border-4 border-gray-200 group-hover:border-primary-300 transition-all duration-500">
                {/* Inner Frame */}
                <div className="relative bg-gradient-to-br from-gray-100 to-white rounded-2xl p-1">
                  {/* Photo Container */}
                  <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
                    <div className="relative h-96 overflow-hidden">
                      <Image
                        src="https://lsf-kosova.com/wp-content/uploads/2023/01/301389055_588419759388009_3208215196146071636_n-500x323.png"
                        alt="In Partnership with PHI Architects"
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                      
                      {/* Animated Border Glow */}
                      <div className="absolute inset-0 border-2 border-primary-500/0 group-hover:border-primary-500/60 rounded-xl transition-all duration-500"></div>
                      
                      {/* Professional Corner Brackets */}
                      <div className="absolute inset-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="absolute top-0 left-0 w-10 h-10 border-l-3 border-t-3 border-white shadow-lg"></div>
                        <div className="absolute top-0 right-0 w-10 h-10 border-r-3 border-t-3 border-white shadow-lg"></div>
                        <div className="absolute bottom-0 left-0 w-10 h-10 border-l-3 border-b-3 border-white shadow-lg"></div>
                        <div className="absolute bottom-0 right-0 w-10 h-10 border-r-3 border-b-3 border-white shadow-lg"></div>
                      </div>
                      
                      {/* Partnership Badge */}
                      <div className="absolute top-6 left-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                        <div className="bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2 border-2 border-primary-500/30 shadow-xl">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-primary-600" />
                            <span className="text-gray-900 font-bold text-sm">Partnership</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* PHI Architects Badge */}
                      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 delay-100">
                        <div className="bg-gradient-to-r from-primary-500/95 to-primary-600/95 backdrop-blur-sm rounded-xl px-4 py-2 border-2 border-primary-400/30 shadow-xl">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                            <span className="text-white font-bold text-sm">PHI Architects</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Decorative Accent Lines */}
                      <div className="absolute top-1/2 left-0 w-2 h-20 bg-gradient-to-b from-primary-500 to-primary-600 rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-1/2"></div>
                      <div className="absolute top-1/2 right-0 w-2 h-20 bg-gradient-to-b from-primary-500 to-primary-600 rounded-l-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-1/2"></div>
                      
                      {/* Shine Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Accent Elements */}
              <div className="absolute -top-3 -left-3 w-6 h-6 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-lg shadow-primary-500/50"></div>
              <div className="absolute -bottom-3 -right-3 w-5 h-5 bg-primary-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 shadow-lg shadow-primary-600/50"></div>
              <div className="absolute top-1/2 -right-3 w-3 h-24 bg-gradient-to-b from-primary-500 to-primary-600 rounded-l-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 transform -translate-y-1/2"></div>
            </div>
          </motion.div>

          {/* Content with Premium White Design */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative group"
          >
            {/* Outer Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-br from-primary-500/20 via-primary-600/10 to-primary-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Main White Frame */}
            <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-gray-100 p-6 md:p-8 group-hover:border-primary-200 transition-all duration-500">
              {/* Decorative Corner Elements */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-primary-500/30 rounded-tl-lg"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-primary-500/30 rounded-tr-lg"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-primary-500/30 rounded-bl-lg"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-primary-500/30 rounded-br-lg"></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Elegant Header */}
                <div className="mb-10 text-center">
                  <div className="inline-flex items-center justify-center gap-5 mb-5">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <Users className="h-10 w-10 text-white" />
                    </div>
                    <div className="h-16 w-1 bg-gradient-to-b from-primary-500 via-primary-600 to-primary-500 rounded-full"></div>
                    <div className="text-left">
                      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                        Në <span className="text-primary-600">Partneritet</span>
                      </h2>
                      <p className="text-lg md:text-xl text-gray-600 font-medium mt-1">me PHI Architects</p>
                    </div>
                  </div>
                  <div className="w-40 h-2 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-500 rounded-full mx-auto shadow-lg"></div>
                </div>
                
                {/* Text Content */}
                <div className="mb-10">
                  <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-200 shadow-inner">
                    <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                      Bashkëpunojmë me <span className="font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded-md">PHI Architects</span> për të ofruar zgjidhje arkitekturore dhe inxhinierike
                      të përsosura për projektet tona. Kjo partneritet na mundëson të kombinojmë ekspertizën
                      tonë në <span className="font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded-md">Light Steel Framing</span> me talentin e tyre në dizajn dhe arkitekturë.
                    </p>
                  </div>
                </div>
                
                {/* Contact Information */}
                <div className="space-y-3 pt-8 border-t-2 border-gray-200">
                  <a
                    href="mailto:info@phi-architects.com"
                    className="flex items-center text-gray-700 hover:text-white transition-all duration-300 group p-4 rounded-xl hover:bg-gradient-to-r hover:from-primary-500 hover:to-primary-600 shadow-md hover:shadow-xl"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-gray-500 group-hover:text-white/80 uppercase tracking-wide mb-1">Email</div>
                      <span className="font-semibold text-lg">info@phi-architects.com</span>
                    </div>
                    <div className="w-2 h-2 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </a>
                  <a
                    href="tel:+38349287407"
                    className="flex items-center text-gray-700 hover:text-white transition-all duration-300 group p-4 rounded-xl hover:bg-gradient-to-r hover:from-primary-500 hover:to-primary-600 shadow-md hover:shadow-xl"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-gray-500 group-hover:text-white/80 uppercase tracking-wide mb-1">Telefon</div>
                      <span className="font-semibold text-lg">049 287 407</span>
                    </div>
                    <div className="w-2 h-2 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </a>
                </div>
                
                {/* Accent Line */}
                <div className="absolute left-0 top-1/2 w-2 h-40 bg-gradient-to-b from-primary-500 to-primary-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-48 transition-all duration-500 transform -translate-y-1/2"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default PartnershipSection

