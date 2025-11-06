'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Building2, Wrench, DraftingCompass, Settings, ArrowRight } from 'lucide-react'
import { useState } from 'react'

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const services = [
    {
      icon: Building2,
      title: 'Light Steel Framing',
      description:
        'Prodhimi i komponenteve nga çeliku i lehtë për ndërtimin e projekteve industriale dhe rezidenciale, duke filluar me planifikim dizajnim dhe implementimin.',
      features: ['Dizajn & Planifikim', 'Prodhim i Komponenteve', 'Montim & Instalim', 'Kontroll Cilësie'],
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/20',
    },
    {
      icon: DraftingCompass,
      title: 'Projektime',
      description:
        'Realizimi i inxhinieringut strukturorë-statikës dhe dizajnit të detajuar për çdo projekt, duke u siguruar përputhje me standardet më të larta.',
      features: ['Dizajn Arkitektural', 'Inxhinieri Strukturore', 'Vizualizime 3D', 'Dokumentacioni Teknik'],
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
    },
    {
      icon: Wrench,
      title: 'Ndërtim Industriale',
      description:
        'Ndërtim i objekteve industriale me teknologjinë e Light Steel Framing, duke ofruar shpejtësi, cilësi dhe qëndrueshmëri.',
      features: ['Halla Industriale', 'Magazina', 'Fabrika', 'Objekte Tregtare'],
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20',
    },
    {
      icon: Settings,
      title: 'Konsultime',
      description:
        'Shërbime profesionale konsultimi për projektet e ndërtimit, duke ofruar këshilla eksperte dhe zgjidhje të personalizuara.',
      features: ['Konsultime Teknike', 'Analiza Projektesh', 'Vlerësim Kostoje', 'Menaxhim Projektesh'],
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  }

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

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
                <span className="inline-block px-4 py-2 bg-orange-100 rounded-full text-orange-600 text-sm font-bold mb-6 border border-orange-300">
                  Shërbimet tona
                </span>
                
                {/* Heading */}
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6">
                  Shërbime <span className="text-orange-600">Profesionale</span>
                </h2>
                
                {/* Divider */}
                <div className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto mb-6"></div>
                
                {/* Description */}
                <p className="text-lg md:text-xl lg:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-semibold">
                  Ofertojmë një gamë të plotë shërbimesh për të plotësuar të gjitha nevojat tuaja të ndërtimit
                </p>
              </div>
            </div>
            
            {/* Accent Line */}
            <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
          </div>
        </motion.div>

        {/* Services Grid - White and Orange Design */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {services.map((service, index) => {
            const ServiceIcon = service.icon
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="relative group"
              >
                {/* Outer Glow Effect */}
                <div className="absolute -inset-2 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Main White Frame */}
                <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 p-6 md:p-8 group-hover:border-orange-300 transition-all duration-500 h-full">
                  {/* Decorative Corner Elements */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-orange-500/30 rounded-tl-lg"></div>
                  <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-orange-500/30 rounded-tr-lg"></div>
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-orange-500/30 rounded-bl-lg"></div>
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-orange-500/30 rounded-br-lg"></div>
                  
                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col">
                    {/* Icon */}
                    <div className="mb-6 text-center">
                      <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <ServiceIcon className="h-8 w-8 text-white" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-4 text-center group-hover:text-orange-600 transition-colors">
                      {service.title}
                    </h3>
                    
                    {/* Description */}
                    <div className="mb-6 flex-1">
                      <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border-2 border-orange-100/50 shadow-inner">
                        <p className="text-gray-700 leading-relaxed text-sm md:text-base text-center">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <div className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center bg-gradient-to-r from-orange-50 to-white rounded-lg p-3 border border-orange-200/50">
                            <div className="w-2 h-2 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-800 font-semibold text-sm md:text-base">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="text-center pt-2">
                      <button
                        type="button"
                        className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-bold text-sm md:text-base hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 group/btn focus:outline-none"
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        aria-expanded={openIndex === index}
                        aria-controls={`service-details-${index}`}
                      >
                        <span>{openIndex === index ? 'Mbyll detajet' : 'Më shumë detaje'}</span>
                        <ArrowRight className={`ml-2 h-4 w-4 transition-transform ${openIndex === index ? 'rotate-90' : ''}`} />
                      </button>
                    </div>
                    {/* Expandable Details */}
                    <div
                      id={`service-details-${index}`}
                      className={openIndex === index ? 'max-h-[1000px] mt-4 transition-all duration-500 ease-in-out overflow-visible' : 'max-h-0 overflow-hidden transition-all duration-500 ease-in-out'}
                    >
                      <div className="bg-orange-50 rounded-xl p-4 border border-orange-200 shadow-inner">
                        <p className="text-gray-800 text-sm md:text-base mb-3">
                          <strong>{service.title}:</strong> {service.description}
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 text-sm md:text-base">
                          {service.features.map((feature, idx) => (
                            <li key={idx}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    {/* Accent Line */}
                    <div className="absolute left-0 top-1/2 w-2 h-24 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-32 transition-all duration-500 transform -translate-y-1/2"></div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Services

