'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, Mail, Phone, Clock, Send, Loader2 } from 'lucide-react'

const ContactContent = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    telephone: '',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', telephone: '', message: '' })
      setTimeout(() => setSubmitStatus('idle'), 5000)
    }, 1200)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Adresa',
      content: 'Rr. Hermine Lekaj, Prishtina,\nKosova, 10000',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@lsf-kosova.com',
      href: 'mailto:info@lsf-kosova.com',
      color: 'from-primary-500 to-primary-600',
    },
    {
      icon: Phone,
      title: 'Numër telefoni',
      content: 'Viber | Whatsapp\n+383 49 538 435',
      href: 'tel:+38349538435',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Clock,
      title: 'Orari i punës',
      content: 'E hënë 8:00 – 16:00\nE martë 8:00 – 16:00\nE mërkurë 8:00 – 16:00\nE enjte 8:00 – 16:00\nE premte 8:00 – 16:00\nE shtunë, e diel - Mbyllur',
      color: 'from-purple-500 to-pink-500',
    },
  ]

  return (
    <section className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900"></div>

      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Contact Info Cards - Premium White and Orange Design */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16"
        >
          {contactInfo.map((info, index) => {
            const InfoIcon = info.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative group/contact"
              >
                {/* Outer Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-2xl blur-lg opacity-0 group-hover/contact:opacity-100 transition-opacity duration-500"></div>
                
                {/* Main White Frame */}
                <div className="relative bg-white rounded-2xl shadow-xl border-4 border-orange-200 p-6 md:p-8 group-hover/contact:border-orange-400 transition-all duration-300 h-full">
                  {/* Decorative Corner Elements */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-orange-500/30 rounded-tl-lg"></div>
                  <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-orange-500/30 rounded-tr-lg"></div>
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-orange-500/30 rounded-bl-lg"></div>
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-orange-500/30 rounded-br-lg"></div>
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 mb-6 group-hover/contact:scale-110 transition-transform shadow-lg">
                      <InfoIcon className="h-8 w-8 text-white" />
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-xl font-black text-gray-900 mb-4 group-hover/contact:text-orange-600 transition-colors">
                      {info.title}
                    </h3>
                    
                    {/* Content */}
                    <div className="bg-gradient-to-br from-orange-50 to-white rounded-xl p-4 border-2 border-orange-100/50">
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-gray-700 hover:text-orange-600 transition-colors whitespace-pre-line font-semibold text-sm leading-relaxed block"
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="text-gray-700 whitespace-pre-line font-semibold text-sm leading-relaxed">
                          {info.content}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  {/* Accent Line */}
                  <div className="absolute left-0 top-1/2 w-1 h-16 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-0 group-hover/contact:opacity-100 transition-opacity duration-300 transform -translate-y-1/2"></div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Map and Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative group"
          >
            {/* Outer Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Main White Frame */}
            <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 group-hover:border-orange-300 transition-all duration-500 overflow-hidden">
              {/* Decorative Corner Elements */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-orange-500/30 rounded-tl-lg z-10"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-orange-500/30 rounded-tr-lg z-10"></div>
              
              {/* Header */}
              <div className="relative z-10 bg-gradient-to-br from-gray-50 to-white p-6 border-b-2 border-orange-100/50">
                <h2 className="text-2xl md:text-3xl font-black text-gray-900">
                  Lokacioni
                </h2>
                <div className="w-16 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mt-3"></div>
              </div>
              
              {/* Map Container */}
              <div className="relative p-4 bg-gradient-to-br from-gray-50 to-white">
                <div className="relative rounded-xl overflow-hidden border-2 border-orange-100/50">
                  <div className="aspect-video w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2933.7233221270308!2d21.123592727122!3d42.6672182008904!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNDLCsDQwJzAyLjMiTiAyMcKwMDcnMjQuOSJF!5e0!3m2!1sen!2s!4v1675783355210!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-xl"
                    ></iframe>
                  </div>
                </div>
              </div>
              
              {/* Accent Line */}
              <div className="absolute left-0 top-1/2 w-2 h-24 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-1/2"></div>
            </div>
          </motion.div>

          {/* Contact Form Section - Premium White and Orange Design */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="relative group"
          >
            {/* Outer Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Main White Frame */}
            <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 group-hover:border-orange-300 transition-all duration-500 p-6 md:p-8">
              {/* Decorative Corner Elements */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-orange-500/30 rounded-tl-lg"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-orange-500/30 rounded-tr-lg"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-orange-500/30 rounded-bl-lg"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-orange-500/30 rounded-br-lg"></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Header */}
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 mb-6 border-2 border-orange-100/50 shadow-inner">
                  <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-3">
                    Forma e kontaktit
                  </h2>
                  <div className="w-16 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"></div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block text-gray-900 font-bold mb-2">
                      Emri <span className="text-orange-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border-2 border-orange-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all font-semibold"
                      placeholder="Emri juaj"
                    />
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-gray-900 font-bold mb-2">
                      Email <span className="text-orange-600">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border-2 border-orange-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all font-semibold"
                      placeholder="email@example.com"
                    />
                  </div>

                  {/* Phone Field */}
                  <div>
                    <label htmlFor="telephone" className="block text-gray-900 font-bold mb-2">
                      Telefoni
                    </label>
                    <input
                      type="tel"
                      id="telephone"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border-2 border-orange-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all font-semibold"
                      placeholder="+383 XX XXX XXX"
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-gray-900 font-bold mb-2">
                      Mesazhi
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border-2 border-orange-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all resize-none font-semibold"
                      placeholder="Shkruani mesazhin tuaj këtu..."
                    ></textarea>
                  </div>

                  {/* Submit Status Messages */}
                  {submitStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-green-50 border-2 border-green-500/50 rounded-xl text-green-700 font-semibold"
                    >
                      Mesazhi u dërgua me sukses! Do t'ju kontaktojmë së shpejti.
                    </motion.div>
                  )}


                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-black text-lg hover:shadow-xl hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 border-2 border-orange-400"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Duke dërguar...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        <span>Dërgo mesazhin</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
              
              {/* Accent Line */}
              <div className="absolute left-0 top-1/2 w-2 h-24 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-1/2"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ContactContent

