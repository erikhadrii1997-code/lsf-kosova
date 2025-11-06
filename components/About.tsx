'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Users, Target, Zap, Building2, Shield, Lightbulb, CheckCircle } from 'lucide-react'

import Image from 'next/image'
import { useState } from 'react'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const stats = [
    { icon: Award, value: '10+', label: 'Vjet Eksperience', color: 'from-yellow-500 to-orange-500' },
    { icon: Building2, value: '50+', label: 'Projekte të Përfunduara', color: 'from-blue-500 to-cyan-500' },
    { icon: Target, value: '100%', label: 'Kënaqësi Klientësh', color: 'from-green-500 to-emerald-500' },
    { icon: Zap, value: '24/7', label: 'Mbështetje', color: 'from-purple-500 to-pink-500' },
  ]

  const features = [
    {
      icon: Shield,
      title: 'Cilësi e Lartë',
      description: 'Implementim i inovacioneve teknologjike me cilësi të lartë'
    },
    {
      icon: CheckCircle,
      title: 'Përputhje me Standardet',
      description: 'Në përputhje me kërkesat dhe parametrat e tregut'
    },
    {
      icon: Lightbulb,
      title: 'Efikasitet',
      description: 'Efikasitet i lartë në prodhim dhe logjistikë'
    }
  ]

  const values = [
    {
      title: 'Shërbime Profesionale',
      subtitle: 'Zgjidhje të Integruara',
      description:
        'Aktiviteti ynë kryesor është prodhimi i LSFs (Light Steel Framing), komponenteve nga çeliku i lehtë, për ndërtimin e projekteve industriale dhe rezidenciale, duke filluar me planifikim dizajnim dhe implementimin.',
      image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/4-900x600.png',
      highlights: [
        'Planifikim dhe dizajn profesional',
        'Prodhim i komponenteve LSF',
        'Implementim i projekteve komplekse'
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  const [showMore, setShowMore] = useState(false);

  return (
    <section id="about" className="py-24 relative overflow-hidden">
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
                  Rreth neve
                </span>
                
                {/* Heading */}
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6">
                  Ndërtojmë të <span className="text-orange-600">Ardhmen</span>
                </h2>
                
                {/* Divider */}
                <div className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto mb-6"></div>
                
                {/* Description */}
                <p className="text-lg md:text-xl lg:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-semibold">
                  Ne jemi ekspertë në ndërtimin me <span className="text-orange-600 font-bold">Light Steel Framing</span>, duke ofruar zgjidhje moderne dhe të qëndrueshme
                </p>
              </div>
            </div>
            
            {/* Accent Line */}
            <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
          </div>
        </motion.div>

        {/* Stats - White and Orange Design */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-20 relative group"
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
            
            {/* Stats Grid */}
            <div className="relative z-10">
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-orange-100/50 shadow-inner">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      whileHover={{ y: -8, scale: 1.05 }}
                      className="relative group/stat"
                    >
                      {/* Individual Stat Card */}
                      <div className="relative bg-white rounded-2xl p-6 border-2 border-orange-200 hover:border-orange-400 transition-all duration-300 shadow-md hover:shadow-xl group-hover/stat:bg-gradient-to-br group-hover/stat:from-orange-50 group-hover/stat:to-white">
                        {/* Icon Container */}
                        <div className="relative inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 mb-4 group-hover/stat:scale-110 transition-transform duration-300 shadow-lg">
                          <stat.icon className="h-8 w-8 text-white" />
                        </div>
                        
                        {/* Value */}
                        <div className="text-3xl md:text-4xl font-black text-gray-900 mb-2 group-hover/stat:text-orange-600 transition-colors">
                          {stat.value}
                        </div>
                        
                        {/* Label */}
                        <div className="text-gray-700 text-sm md:text-base font-semibold group-hover/stat:text-orange-700 transition-colors">
                          {stat.label}
                        </div>
                        
                        {/* Decorative Accent Line */}
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent rounded-full opacity-0 group-hover/stat:opacity-100 transition-opacity duration-300"></div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Accent Line */}
            <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
          </div>
        </motion.div>

        {/* Features Section - White and Orange Design */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 relative group"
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
            
            {/* Content */}
            <div className="relative z-10">
              {/* Header Section */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 border-2 border-orange-100/50 shadow-inner mb-8">
                <div className="text-center">
                  {/* Badge */}
                  <span className="inline-block px-4 py-2 bg-orange-100 rounded-full text-orange-600 text-sm font-bold mb-6 border border-orange-300">
                    Përse të na zgjidhni
                  </span>
                  
                  {/* Heading */}
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
                    Përse të na <span className="text-orange-600">zgjidhni</span>
                  </h3>
                  
                  {/* Divider */}
                  <div className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto mb-4"></div>
                  
                  {/* Description */}
                  <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed font-semibold">
                    Tre arsyet kryesore që na bëjnë të veçantë në industrinë e ndërtimit
                  </p>
                </div>
              </div>
              
              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    whileHover={{ y: -10, scale: 1.02 }}
                    className="relative group/feature"
                  >
                    {/* Individual Feature Card */}
                    <div className="relative bg-white rounded-2xl p-6 md:p-8 text-center border-2 border-orange-200 hover:border-orange-400 transition-all duration-300 shadow-md hover:shadow-xl group-hover/feature:bg-gradient-to-br group-hover/feature:from-orange-50 group-hover/feature:to-white h-full">
                      {/* Icon Container */}
                      <div className="relative inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 mb-6 group-hover/feature:scale-110 transition-transform duration-300 shadow-lg">
                        <feature.icon className="h-8 w-8 text-white" />
                      </div>
                      
                      {/* Title */}
                      {/* Title, skip if Projektime or Konsultime */}
                      {feature.title !== 'Projektime' && feature.title !== 'Konsultime' && (
                        <h4 className="text-xl md:text-2xl font-black text-gray-900 mb-4 group-hover/feature:text-orange-600 transition-colors">
                          {feature.title}
                        </h4>
                      )}
                      
                      {/* Description, skip if Projektime or Konsultime */}
                      {feature.title !== 'Projektime' && feature.title !== 'Konsultime' && (
                        <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-orange-100/50">
                          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                            {feature.description}
                          </p>
                        </div>
                      )}
                      
                      {/* Decorative Accent Line */}
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent rounded-full opacity-0 group-hover/feature:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            {/* Accent Line */}
            <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
          </div>
        </motion.div>

        {/* Values */}
        <div className="space-y-24">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}
            >
              <div className="flex-1">
                <div className="relative group">
                  {/* Professional White Frame System */}
                  <div className="relative">
                    
                    {/* Premium White/Orange Frame Container - Responsive and Consistent */}
                    <div className="relative group-hover:scale-[1.01] transition-all duration-500 ease-out">
                      {/* Main White Frame with Orange Border and Corners */}
                      <div className="w-full max-w-md h-60 sm:h-80 md:h-96 rounded-2xl overflow-hidden bg-white flex items-center justify-center shadow-2xl border-4 border-orange-200 relative">
                        {/* Decorative Orange Corners */}
                        <div className="absolute top-2 left-2 w-6 h-6 border-l-4 border-t-4 border-orange-500/60 rounded-tl-xl"></div>
                        <div className="absolute top-2 right-2 w-6 h-6 border-r-4 border-t-4 border-orange-500/60 rounded-tr-xl"></div>
                        <div className="absolute bottom-2 left-2 w-6 h-6 border-l-4 border-b-4 border-orange-500/60 rounded-bl-xl"></div>
                        <div className="absolute bottom-2 right-2 w-6 h-6 border-r-4 border-b-4 border-orange-500/60 rounded-br-xl"></div>
                        {/* Image */}
                        <Image
                          src={value.image}
                          alt={value.title}
                          width={900}
                          height={600}
                          className="object-cover w-full h-full rounded-xl"
                          sizes="(max-width: 768px) 100vw, 50vw"
                          priority
                        />
                      </div>
                    </div>
                    {/* Clean Side Accent - Orange for consistency */}
                    <div className="absolute -left-1 top-1/2 w-1 h-16 bg-orange-500 rounded-full opacity-80 group-hover:opacity-100 group-hover:h-20 transition-all duration-400 transform -translate-y-1/2"></div>
                    <div className="absolute -left-2 bottom-1/4 w-1 h-12 bg-gradient-to-t from-orange-200 to-orange-400 rounded-full opacity-70 group-hover:opacity-100 group-hover:w-2 group-hover:h-16 group-hover:from-orange-400 group-hover:to-orange-600 transition-all duration-500 shadow-md"></div>
                    <div className="absolute -right-2 top-1/3 w-1 h-12 bg-gradient-to-b from-orange-200 to-orange-400 rounded-full opacity-70 group-hover:opacity-100 group-hover:w-2 group-hover:h-16 group-hover:from-orange-400 group-hover:to-orange-600 transition-all duration-500 shadow-md"></div>
                    <div className="absolute -right-2 bottom-1/3 w-1 h-12 bg-gradient-to-t from-orange-200 to-orange-400 rounded-full opacity-70 group-hover:opacity-100 group-hover:w-2 group-hover:h-16 group-hover:from-orange-400 group-hover:to-orange-600 transition-all duration-500 shadow-md"></div>
                  </div>
                </div>
              </div>
              <div className="flex-1">
                {/* Professional Quote Design */}
                <div className="relative p-8 bg-white rounded-2xl border-2 border-gray-200 shadow-lg group-hover:border-primary-500 transition-all duration-500">
                  {/* Quote marks */}
                  <div className="absolute top-4 left-4 text-3xl text-primary-500 font-serif">"</div>
                  <div className="absolute bottom-4 right-4 text-3xl text-primary-500 font-serif rotate-180">"</div>
                  
                  {/* Orange accent line */}
                  <div className="absolute left-0 top-1/2 w-1 h-16 bg-primary-500 rounded-full transform -translate-y-1/2"></div>
                  
                  <div className="relative z-10 pl-6">
                    {/* Main heading */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      <span className="text-primary-500">Zgjidhje të Integruara</span>
                    </h3>
                    <h4 className="text-xl font-semibold text-primary-500 mb-6">
                      Shërbime Profesionale
                    </h4>
                    <div className={showMore ? "max-h-[1000px] transition-all duration-500 ease-in-out overflow-visible" : "max-h-0 overflow-hidden transition-all duration-500 ease-in-out"}>
                      <p className="text-gray-700 leading-relaxed mb-8 italic mt-2">
                        Aktiviteti ynë kryesor është prodhimi i LSFs (Light Steel Framing), komponenteve nga çeliku i lehtë, për ndërtimin e projekteve industriale dhe rezidenciale, duke filluar me planifikim dizajnim dhe implementimin.
                      </p>
                      <ul className="space-y-3 mb-6">
                        <li className="flex items-center gap-3 text-gray-700">
                          <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                          <span>Planifikim dhe dizajn profesional</span>
                        </li>
                        <li className="flex items-center gap-3 text-gray-700">
                          <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                          <span>Prodhim i komponenteve LSF</span>
                        </li>
                        <li className="flex items-center gap-3 text-gray-700">
                          <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                          <span>Implementim i projekteve komplekse</span>
                        </li>
                      </ul>
                    </div>
                    <button
                      className="px-6 py-3 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors duration-300"
                      onClick={() => setShowMore((v) => !v)}
                    >
                      {showMore ? 'Mbyll' : 'Më shumë'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About

