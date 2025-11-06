'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Phone, Briefcase, Award, Users } from 'lucide-react'

const TeamSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const teamMembers = [
    {
      name: 'Dukagjin Manxhuka',
      role: 'CEO',
      phone: '+44 7584 337 273',
      email: '',
      icon: Briefcase,
    },
    {
      name: 'Bernard Nushi',
      role: 'Partner and Chief Architect',
      phone: '+383 49 287 407',
      email: '',
      icon: Award,
    },
    {
      name: 'Bujar Gosalci',
      role: 'CFO',
      phone: '+383 44 146 020',
      email: '',
      icon: Users,
    },
  ]

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-800"></div>

      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-600 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header - White Frame Design */}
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
          <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 p-6 md:p-8 group-hover:border-orange-300 transition-all duration-500 max-w-4xl mx-auto">
            {/* Decorative Corner Elements */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-orange-500/30 rounded-tl-lg"></div>
            <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-orange-500/30 rounded-tr-lg"></div>
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-orange-500/30 rounded-bl-lg"></div>
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-orange-500/30 rounded-br-lg"></div>
            
            {/* Content */}
            <div className="relative z-10">
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-orange-100/50 shadow-inner">
                <span className="inline-block px-4 py-2 bg-orange-100 rounded-full text-orange-600 text-sm font-bold mb-6 border border-orange-300">
                  Ekipi ynë
                </span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4">
                  Takohuni me <span className="text-orange-600">Ekipin</span>
                </h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto mb-6"></div>
                <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                  Anëtarët e ekipit tonë të menaxhimit janë profesionalisht të kualifikuar në fushat e tyre përkatëse
                </p>
              </div>
            </div>
            
            {/* Accent Line */}
            <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
          </div>
        </motion.div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => {
            const MemberIcon = member.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="relative group"
              >
                {/* Outer Glow Effect */}
                <div className="absolute -inset-2 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Main White Card */}
                <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 p-8 group-hover:border-orange-300 transition-all duration-500">
                  {/* Decorative Corner Elements */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-orange-500/30 rounded-tl-lg"></div>
                  <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-orange-500/30 rounded-tr-lg"></div>
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-orange-500/30 rounded-bl-lg"></div>
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-orange-500/30 rounded-br-lg"></div>
                  
                  {/* Content */}
                  <div className="relative z-10 text-center">
                    {/* Icon */}
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <MemberIcon className="h-10 w-10 text-white" />
                    </div>
                    
                    {/* Name */}
                    <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-3">
                      {member.name}
                    </h3>
                    
                    {/* Role Badge */}
                    <div className="inline-block px-4 py-2 bg-gradient-to-r from-orange-100 to-orange-50 rounded-full border-2 border-orange-200 mb-6">
                      <p className="text-orange-600 font-bold text-sm md:text-base">
                        {member.role}
                      </p>
                    </div>
                    
                    {/* Phone */}
                    <a
                      href={`tel:${member.phone.replace(/\s/g, '')}`}
                      className="flex items-center justify-center gap-3 px-6 py-3 bg-gradient-to-r from-orange-50 to-white rounded-xl border-2 border-orange-200 hover:border-orange-400 hover:bg-orange-50 transition-all duration-300 group/phone"
                    >
                      <Phone className="h-5 w-5 text-orange-600 group-hover/phone:scale-110 transition-transform" />
                      <span className="text-gray-900 font-bold text-base group-hover/phone:text-orange-600 transition-colors">
                        {member.phone}
                      </span>
                    </a>
                  </div>
                  
                  {/* Accent Line */}
                  <div className="absolute left-0 top-1/2 w-2 h-24 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-32 transition-all duration-500 transform -translate-y-1/2"></div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default TeamSection
