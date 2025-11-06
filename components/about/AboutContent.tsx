'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { CheckCircle, Lightbulb, Shield, Zap, Target, Award } from 'lucide-react'
import Image from 'next/image'

const AboutContent = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const benefits = [
    {
      icon: Shield,
      text: 'Ndërtimet e cilësisë së lartë, ergonomi, komfort, siguri, termo-akustik, pa lagështi dhe çarje.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Lightbulb,
      text: 'Sistemi i ndërtimit i përshtatshëm për çdo lloj dizajni.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Target,
      text: 'Përkrahje e detajizuar teknike dhe konsulencë profesionale e procesit të punës.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Award,
      text: 'Material i cilësisë së lartë me performancë superiore.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Zap,
      text: 'Çmime konkurente – ne prodhojmë materialin ndërtimorë.',
      color: 'from-orange-500 to-red-500',
    },
  ]

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-800"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Who We Are */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            {/* Kush jemi Header - Premium White Frame Design */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-8 relative group"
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
                    <div className="flex items-center justify-center md:justify-start gap-4">
                      <div className="w-16 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"></div>
                      <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900">
                        Kush <span className="text-orange-600">jemi</span>
                      </h2>
                    </div>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto md:mx-0 mt-4"></div>
                  </div>
                </div>
                
                {/* Accent Line */}
                <div className="absolute left-0 top-1/2 w-2 h-24 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-32 transition-all duration-500 transform -translate-y-1/2"></div>
              </div>
            </motion.div>

            {/* Image with Premium Frame Design */}
            <div className="relative mb-8 group">
              {/* Outer Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/30 via-orange-600/20 to-orange-500/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Main Frame Container */}
              <div className="relative transform group-hover:scale-[1.02] transition-all duration-500">
                {/* Premium Frame with Orange Border */}
                <div className="relative bg-gradient-to-br from-white via-gray-50 to-white rounded-3xl p-2 shadow-2xl border-4 border-orange-200 group-hover:border-orange-400 transition-all duration-500">
                  {/* Inner Frame */}
                  <div className="relative bg-gradient-to-br from-gray-100 to-white rounded-2xl p-1">
                    {/* Photo Container */}
                    <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
                      <div className="relative h-64 overflow-hidden">
                        <Image
                          src="https://lsf-kosova.com/wp-content/uploads/2023/01/fotolsf2-1000x500.jpg"
                          alt="Kush jemi"
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                        
                        {/* Animated Border Glow - Orange */}
                        <div className="absolute inset-0 border-2 border-orange-500/0 group-hover:border-orange-500/60 rounded-xl transition-all duration-500"></div>
                        
                        {/* Professional Corner Brackets - Orange */}
                        <div className="absolute inset-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                          <div className="absolute top-0 left-0 w-10 h-10 border-l-3 border-t-3 border-orange-500 shadow-lg shadow-orange-500/50"></div>
                          <div className="absolute top-0 right-0 w-10 h-10 border-r-3 border-t-3 border-orange-500 shadow-lg shadow-orange-500/50"></div>
                          <div className="absolute bottom-0 left-0 w-10 h-10 border-l-3 border-b-3 border-orange-500 shadow-lg shadow-orange-500/50"></div>
                          <div className="absolute bottom-0 right-0 w-10 h-10 border-r-3 border-b-3 border-orange-500 shadow-lg shadow-orange-500/50"></div>
                        </div>
                        
                        {/* Information Badge - Orange */}
                        <div className="absolute top-6 left-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                          <div className="bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2 border-2 border-orange-500/30 shadow-xl">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                              <span className="text-gray-900 font-bold text-sm">LSF Kosova</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Decorative Accent Lines - Orange */}
                        <div className="absolute top-1/2 left-0 w-2 h-20 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-1/2 shadow-lg shadow-orange-500/50"></div>
                        <div className="absolute top-1/2 right-0 w-2 h-20 bg-gradient-to-b from-orange-500 to-orange-600 rounded-l-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-1/2 shadow-lg shadow-orange-500/50"></div>
                        
                        {/* Shine Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-200/30 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Accent Elements - Orange */}
                <div className="absolute -top-3 -left-3 w-6 h-6 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-lg shadow-orange-500/50"></div>
                <div className="absolute -bottom-3 -right-3 w-5 h-5 bg-orange-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 shadow-lg shadow-orange-600/50"></div>
                <div className="absolute top-1/2 -right-3 w-3 h-24 bg-gradient-to-b from-orange-500 to-orange-600 rounded-l-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 transform -translate-y-1/2"></div>
              </div>
            </div>

            {/* Premium White Text Container */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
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
                        <span className="text-white font-bold text-2xl">LSF</span>
                      </div>
                      <div className="h-16 w-1 bg-gradient-to-b from-primary-500 via-primary-600 to-primary-500 rounded-full"></div>
                      <div className="text-left">
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                          <span className="text-primary-600">Kush</span> jemi
                        </h3>
                      </div>
                    </div>
                    <div className="w-40 h-2 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-500 rounded-full mx-auto shadow-lg"></div>
                  </div>
                  
                  {/* Text Content with Enhanced Design */}
                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-200 shadow-inner">
                      <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                        Koncepti <span className="font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded-md italic">"Termosteel"</span> është një ngritje për sektorin e ndërtimtarisë si rezultat i
                        inovacioneve dhe mundësisë për përdorimin e çelikut si komponenta kryesore për metodat
                        e qëndrueshme të ndërtimeve industriale dhe rezidenciale.
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-200 shadow-inner">
                      <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                        Aktiviteti ynë kryesor është prodhimi i <span className="font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded-md">LSFs (Light Steel Framing)</span>, komponenteve nga
                        çeliku i lehtë, për ndërtimin e projekteve industriale dhe rezidenciale, duke filluar
                        me planifikim dizajnim dhe implementimin, realizimin e inxhinieringut strukturorë-statikës,
                        dhe montimin e instalimin e komponentëve të çelikut.
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-200 shadow-inner">
                      <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                        Me procesin LSF ofrohet edhe opsioni i ndërtimit të projektit deri në përfundim, që ka
                        mundësi të bëhet enkas për kërkesat e klientit me qëllim që realizimi të jetë efikas dhe
                        produktiv si rezultat i shpejtësisë, përshtatshmërisë, dhe cilësisë superiore të materialit
                        ndërtimor.
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-200 shadow-inner">
                      <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                        Ne jemi një grup aktiv dhe dinamik biznesi të dedikuar në implementimin e inovacioneve
                        teknologjike, me cilësi të lartë, në përputhje me kërkesat dhe parametrat e tregut, me
                        përgjegjësi të lartë sociale, efikasitet në prodhim dhe logjistikë, dhe me objektiv të
                        ngritjes së aftësive profesionale të talentit të punësuar nga trevat tona.
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-200 shadow-inner">
                      <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                        Gjithashtu ne përpiqemi që vazhdimisht t'i përfeksionojmë proceset tona, produktet dhe
                        aktivitetet, për të arritur përsosmëri të shërbimeve që i ofrojmë, në mbrojtje të ambientit,
                        dhe përkujdesje për profesionalitetin dhe mirëqenien e punëtorëve të kompanisë.
                      </p>
                    </div>
                  </div>
                  
                  {/* Accent Line */}
                  <div className="absolute left-0 top-1/2 w-2 h-40 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-48 transition-all duration-500 transform -translate-y-1/2"></div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Innovations */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Inovacione Header - Premium White Frame Design */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8 relative group"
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
                    <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
                      <div className="w-16 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"></div>
                      <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 text-center md:text-left">
                        <span className="text-gray-900">Inovacione</span> <span className="text-orange-600">dhe</span> ndërtime për një <span className="text-orange-600">të ardhme</span> më të mirë
                      </h2>
                    </div>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto md:mx-0"></div>
                  </div>
                </div>
                
                {/* Accent Line */}
                <div className="absolute left-0 top-1/2 w-2 h-24 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-32 transition-all duration-500 transform -translate-y-1/2"></div>
              </div>
            </motion.div>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="relative group/benefit"
                >
                  {/* Outer Glow Effect */}
                  <div className="absolute -inset-1 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-2xl blur-lg opacity-0 group-hover/benefit:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Main White Frame */}
                  <div className="relative bg-white rounded-2xl shadow-xl border-2 border-orange-200 p-5 md:p-6 group-hover/benefit:border-orange-400 transition-all duration-300">
                    {/* Decorative Corner Elements */}
                    <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-orange-500/30 rounded-tl-lg"></div>
                    <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-orange-500/30 rounded-tr-lg"></div>
                    <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-orange-500/30 rounded-bl-lg"></div>
                    <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-orange-500/30 rounded-br-lg"></div>
                    
                    <div className="relative z-10 flex items-start space-x-4">
                      {/* Icon Container */}
                      <div className="flex-shrink-0 p-3 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 group-hover/benefit:scale-110 transition-transform shadow-lg">
                        <benefit.icon className="h-6 w-6 text-white" />
                      </div>
                      
                      {/* Text Content */}
                      <div className="flex-1">
                        <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-orange-100/50 shadow-inner">
                          <p className="text-gray-700 leading-relaxed font-semibold text-sm md:text-base">{benefit.text}</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Accent Line */}
                    <div className="absolute left-0 top-1/2 w-1 h-16 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover/benefit:opacity-100 transition-opacity duration-300 transform -translate-y-1/2"></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutContent

