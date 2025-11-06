'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Check, Zap, Shield, Recycle, Wrench, Factory } from 'lucide-react'

const LSFContent = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-800"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main Description with Premium White Frame */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mb-16 relative group"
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
                <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed text-center">
                  Aktiviteti ynë kryesor është prodhimi i <span className="font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-md">LSFs (Light Steel Framing)</span>, komponenteve nga çeliku i lehtë, për ndërtimin e projekteve industriale dhe rezidenciale, duke filluar me planifikim dizajnim dhe implementimin, realizimin e inxhinieringut strukturorë-statikës, dhe montimin e instalimin e komponentëve të çelikut.
                </p>
              </div>
            </div>
            
            {/* Accent Line */}
            <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
          </div>
        </motion.div>

        {/* Technology Section - White and Orange Design */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mb-12 relative group max-w-3xl mx-auto"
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
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-orange-100/50 shadow-inner">
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900">
                    <span className="text-gray-900">Teknologjia</span>
                  </h2>
                  <div className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto mt-4"></div>
                </div>
              </div>
              
              {/* Accent Line */}
              <div className="absolute left-0 top-1/2 w-2 h-24 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-32 transition-all duration-500 transform -translate-y-1/2"></div>
            </div>
          </motion.div>

          {/* Technology Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {/* Çeliku gjerman */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="relative group/tech"
            >
              {/* Outer Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-2xl blur-lg opacity-0 group-hover/tech:opacity-100 transition-opacity duration-500"></div>
              
              {/* Main White Frame */}
              <div className="relative bg-white rounded-2xl shadow-xl border-4 border-orange-200 p-6 group-hover/tech:border-orange-400 transition-all duration-300 h-full">
                {/* Decorative Corner Elements */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-orange-500/30 rounded-tl-lg"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-orange-500/30 rounded-tr-lg"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-orange-500/30 rounded-bl-lg"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-orange-500/30 rounded-br-lg"></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 mb-4 group-hover/tech:scale-110 transition-transform shadow-lg">
                    <Factory className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-black text-gray-900 mb-4 group-hover/tech:text-orange-600 transition-colors">Çeliku gjerman i cilësisë së lartë</h3>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-2 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">S350, S390</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-2 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Veshje zinku e galvanizuar e zhytur në nxehtësi (275 g/m2)</span>
                    </li>
                  </ul>
                </div>
                
                {/* Accent Line */}
                <div className="absolute left-0 top-1/2 w-1 h-16 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover/tech:opacity-100 transition-opacity duration-300 transform -translate-y-1/2"></div>
              </div>
            </motion.div>

            {/* Inxhinieri */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="relative group/tech"
            >
              {/* Outer Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-2xl blur-lg opacity-0 group-hover/tech:opacity-100 transition-opacity duration-500"></div>
              
              {/* Main White Frame */}
              <div className="relative bg-white rounded-2xl shadow-xl border-4 border-orange-200 p-6 group-hover/tech:border-orange-400 transition-all duration-300 h-full">
                {/* Decorative Corner Elements */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-orange-500/30 rounded-tl-lg"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-orange-500/30 rounded-tr-lg"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-orange-500/30 rounded-bl-lg"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-orange-500/30 rounded-br-lg"></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 mb-4 group-hover/tech:scale-110 transition-transform shadow-lg">
                    <Zap className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-black text-gray-900 mb-4 group-hover/tech:text-orange-600 transition-colors">Inxhinieri Superiore</h3>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-2 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Departamenti i R&D ofron zgjidhje të avancuara</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-2 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Ne marrim parasysh klimën lokale dhe kushtet e tokës</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-2 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Në përputhje me Rregulloret Kombëtare dhe Standardet Ndërkombëtare</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-2 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Projektet janë të dizajnuara me softuer të veçantë CAD-CAM</span>
                    </li>
                  </ul>
                </div>
                
                {/* Accent Line */}
                <div className="absolute left-0 top-1/2 w-1 h-16 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover/tech:opacity-100 transition-opacity duration-300 transform -translate-y-1/2"></div>
              </div>
            </motion.div>

            {/* Teknikat */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="relative group/tech"
            >
              {/* Outer Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-2xl blur-lg opacity-0 group-hover/tech:opacity-100 transition-opacity duration-500"></div>
              
              {/* Main White Frame */}
              <div className="relative bg-white rounded-2xl shadow-xl border-4 border-orange-200 p-6 group-hover/tech:border-orange-400 transition-all duration-300 h-full">
                {/* Decorative Corner Elements */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-orange-500/30 rounded-tl-lg"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-orange-500/30 rounded-tr-lg"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-orange-500/30 rounded-bl-lg"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-orange-500/30 rounded-br-lg"></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 mb-4 group-hover/tech:scale-110 transition-transform shadow-lg">
                    <Wrench className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-black text-gray-900 mb-4 group-hover/tech:text-orange-600 transition-colors">Teknikat më të avancuara të prodhimit</h3>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-2 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Procesi i prodhimit të certifikuar CE</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-2 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Prodhim super i shpejtë me linja të automatizuara</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-2 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Linjat e prodhimit CNC eliminojnë gabimin njerëzor</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-2 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Kodet e shtypura me lazer sigurojnë paketim dhe montim të zgjuar</span>
                    </li>
                  </ul>
                </div>
                
                {/* Accent Line */}
                <div className="absolute left-0 top-1/2 w-1 h-16 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover/tech:opacity-100 transition-opacity duration-300 transform -translate-y-1/2"></div>
              </div>
            </motion.div>

            {/* Montim */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="relative group/tech"
            >
              {/* Outer Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-2xl blur-lg opacity-0 group-hover/tech:opacity-100 transition-opacity duration-500"></div>
              
              {/* Main White Frame */}
              <div className="relative bg-white rounded-2xl shadow-xl border-4 border-orange-200 p-6 group-hover/tech:border-orange-400 transition-all duration-300 h-full">
                {/* Decorative Corner Elements */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-orange-500/30 rounded-tl-lg"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-orange-500/30 rounded-tr-lg"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-orange-500/30 rounded-bl-lg"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-orange-500/30 rounded-br-lg"></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 mb-4 group-hover/tech:scale-110 transition-transform shadow-lg">
                    <Zap className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-black text-gray-900 mb-4 group-hover/tech:text-orange-600 transition-colors">Montim i shpejtë</h3>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-2 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Sistemi me bulona me fortësi të lartë</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-2 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Procesi i lehtë dhe i thjeshtë</span>
                    </li>
                  </ul>
                </div>
                
                {/* Accent Line */}
                <div className="absolute left-0 top-1/2 w-1 h-16 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover/tech:opacity-100 transition-opacity duration-300 transform -translate-y-1/2"></div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Advantages Section - White and Orange Design */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mb-12 relative group max-w-3xl mx-auto"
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
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-orange-100/50 shadow-inner">
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900">
                    Përparësitë e <span className="text-orange-600">LSF-ës</span>
                  </h2>
                  <div className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto mt-4"></div>
                </div>
              </div>
              
              {/* Accent Line */}
              <div className="absolute left-0 top-1/2 w-2 h-24 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-32 transition-all duration-500 transform -translate-y-1/2"></div>
            </div>
          </motion.div>

          {/* Advantages Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Struktura çeliku */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="relative group/advantage"
            >
              {/* Outer Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-2xl blur-lg opacity-0 group-hover/advantage:opacity-100 transition-opacity duration-500"></div>
              
              {/* Main White Frame */}
              <div className="relative bg-white rounded-2xl shadow-xl border-4 border-orange-200 p-6 md:p-8 group-hover/advantage:border-orange-400 transition-all duration-300 h-full">
                {/* Decorative Corner Elements */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-orange-500/30 rounded-tl-lg"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-orange-500/30 rounded-tr-lg"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-orange-500/30 rounded-bl-lg"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-orange-500/30 rounded-br-lg"></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 mb-6 group-hover/advantage:scale-110 transition-transform shadow-lg">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-black text-gray-900 mb-4 group-hover/advantage:text-orange-600 transition-colors">Struktura çeliku të qëndrueshme me forcë të lartë</h3>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Çeliku i lehtë ka raportin më të lartë të forcës ndaj peshës se çdo materia tjetër ndërtimi</span>
                    </li>
                  </ul>
                </div>
                
                {/* Accent Line */}
                <div className="absolute left-0 top-1/2 w-1 h-20 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover/advantage:opacity-100 transition-opacity duration-300 transform -translate-y-1/2"></div>
              </div>
            </motion.div>

            {/* Struktura nga çeliku i lehtë */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="relative group/advantage"
            >
              {/* Outer Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-2xl blur-lg opacity-0 group-hover/advantage:opacity-100 transition-opacity duration-500"></div>
              
              {/* Main White Frame */}
              <div className="relative bg-white rounded-2xl shadow-xl border-4 border-orange-200 p-6 md:p-8 group-hover/advantage:border-orange-400 transition-all duration-300 h-full">
                {/* Decorative Corner Elements */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-orange-500/30 rounded-tl-lg"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-orange-500/30 rounded-tr-lg"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-orange-500/30 rounded-bl-lg"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-orange-500/30 rounded-br-lg"></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 mb-6 group-hover/advantage:scale-110 transition-transform shadow-lg">
                    <Zap className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-black text-gray-900 mb-4 group-hover/advantage:text-orange-600 transition-colors">Struktura nga çeliku i lehtë</h3>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Mesatarisht strukturë 30% më e lehtë</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Ulja e kostove të transportit</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Temel më i thjeshtë dhe më pak gërmim për shkak të peshës më të ulët</span>
                    </li>
                  </ul>
                </div>
                
                {/* Accent Line */}
                <div className="absolute left-0 top-1/2 w-1 h-20 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover/advantage:opacity-100 transition-opacity duration-300 transform -translate-y-1/2"></div>
              </div>
            </motion.div>

            {/* Ndërtimi i shpejt */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="relative group/advantage"
            >
              {/* Outer Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-2xl blur-lg opacity-0 group-hover/advantage:opacity-100 transition-opacity duration-500"></div>
              
              {/* Main White Frame */}
              <div className="relative bg-white rounded-2xl shadow-xl border-4 border-orange-200 p-6 md:p-8 group-hover/advantage:border-orange-400 transition-all duration-300 h-full">
                {/* Decorative Corner Elements */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-orange-500/30 rounded-tl-lg"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-orange-500/30 rounded-tr-lg"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-orange-500/30 rounded-bl-lg"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-orange-500/30 rounded-br-lg"></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 mb-6 group-hover/advantage:scale-110 transition-transform shadow-lg">
                    <Wrench className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-black text-gray-900 mb-4 group-hover/advantage:text-orange-600 transition-colors">Ndërtimi i shpejt dhe lehtë</h3>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Ndërtim i shpejtë dhe i pastër</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Profilet e para-fabrikuara montohen me bulona</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Pa saldim, pa prerje</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Më pak fuqi punëtore</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Nuk ka nevojë për makineri të rëndë</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Shpenzime të ulëta</span>
                    </li>
                  </ul>
                </div>
                
                {/* Accent Line */}
                <div className="absolute left-0 top-1/2 w-1 h-20 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover/advantage:opacity-100 transition-opacity duration-300 transform -translate-y-1/2"></div>
              </div>
            </motion.div>

            {/* Pa mirëmbajtje */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="relative group/advantage"
            >
              {/* Outer Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-2xl blur-lg opacity-0 group-hover/advantage:opacity-100 transition-opacity duration-500"></div>
              
              {/* Main White Frame */}
              <div className="relative bg-white rounded-2xl shadow-xl border-4 border-orange-200 p-6 md:p-8 group-hover/advantage:border-orange-400 transition-all duration-300 h-full">
                {/* Decorative Corner Elements */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-orange-500/30 rounded-tl-lg"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-orange-500/30 rounded-tr-lg"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-orange-500/30 rounded-bl-lg"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-orange-500/30 rounded-br-lg"></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 mb-6 group-hover/advantage:scale-110 transition-transform shadow-lg">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-black text-gray-900 mb-4 group-hover/advantage:text-orange-600 transition-colors">Pa mirëmbajtje</h3>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Rezistencë optimale ndaj korrozionit</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Pamje estetike e qëndrueshme</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Nuk ka nevojë për ngjyrosje</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Nuk ka nevojë për gryerje</span>
                    </li>
                  </ul>
                </div>
                
                {/* Accent Line */}
                <div className="absolute left-0 top-1/2 w-1 h-20 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover/advantage:opacity-100 transition-opacity duration-300 transform -translate-y-1/2"></div>
              </div>
            </motion.div>

            {/* Rezistent ndaj tërmeteve */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1.0 }}
              className="relative group/advantage"
            >
              {/* Outer Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-2xl blur-lg opacity-0 group-hover/advantage:opacity-100 transition-opacity duration-500"></div>
              
              {/* Main White Frame */}
              <div className="relative bg-white rounded-2xl shadow-xl border-4 border-orange-200 p-6 md:p-8 group-hover/advantage:border-orange-400 transition-all duration-300 h-full">
                {/* Decorative Corner Elements */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-orange-500/30 rounded-tl-lg"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-orange-500/30 rounded-tr-lg"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-orange-500/30 rounded-bl-lg"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-orange-500/30 rounded-br-lg"></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 mb-6 group-hover/advantage:scale-110 transition-transform shadow-lg">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-black text-gray-900 mb-4 group-hover/advantage:text-orange-600 transition-colors">Rezistent ndaj tërmeteve</h3>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Rezistenca më e lartë e mundshme ndaj tërmeteve midis sistemeve të ndërtimit</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Të lehta dhe fleksibile</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Të qëndrueshme ndaj katastrofave natyrore</span>
                    </li>
                  </ul>
                </div>
                
                {/* Accent Line */}
                <div className="absolute left-0 top-1/2 w-1 h-20 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover/advantage:opacity-100 transition-opacity duration-300 transform -translate-y-1/2"></div>
              </div>
            </motion.div>

            {/* Ndërtimi i qëndrueshëm */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1.1 }}
              className="relative group/advantage"
            >
              {/* Outer Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-2xl blur-lg opacity-0 group-hover/advantage:opacity-100 transition-opacity duration-500"></div>
              
              {/* Main White Frame */}
              <div className="relative bg-white rounded-2xl shadow-xl border-4 border-orange-200 p-6 md:p-8 group-hover/advantage:border-orange-400 transition-all duration-300 h-full">
                {/* Decorative Corner Elements */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-orange-500/30 rounded-tl-lg"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-orange-500/30 rounded-tr-lg"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-orange-500/30 rounded-bl-lg"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-orange-500/30 rounded-br-lg"></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 mb-6 group-hover/advantage:scale-110 transition-transform shadow-lg">
                    <Recycle className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-black text-gray-900 mb-4 group-hover/advantage:text-orange-600 transition-colors">Ndërtimi i qëndrueshëm</h3>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Struktura të ripërdorshme</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Materiale të riciklueshme (deri në 50% e çelikut të ri është nga reciklimi)</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Ulja e kostove të mbetjeve dhe asgjësimit</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Më pak emetime karboni në prodhim dhe montim</span>
                    </li>
                    <li className="flex items-start bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-100/50">
                      <Check className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold text-sm">Mundësia e integrimit të teknologjisë solare</span>
                    </li>
                  </ul>
                </div>
                
                {/* Accent Line */}
                <div className="absolute left-0 top-1/2 w-1 h-20 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover/advantage:opacity-100 transition-opacity duration-300 transform -translate-y-1/2"></div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default LSFContent
