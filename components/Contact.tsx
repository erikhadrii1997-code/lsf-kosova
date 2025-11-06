'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Mail, Phone, MapPin, Clock, Send, Loader2 } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

const contactSchema = z.object({
  name: z.string().min(2, 'Emri duhet të jetë të paktën 2 karaktere'),
  email: z.string().email('Email i pavlefshëm'),
  phone: z.string().min(8, 'Telefoni duhet të jetë të paktën 8 karaktere'),
  subject: z.string().min(3, 'Subjekti duhet të jetë të paktën 3 karaktere'),
  message: z.string().min(10, 'Mesazhi duhet të jetë të paktën 10 karaktere'),
})

type ContactFormData = z.infer<typeof contactSchema>

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitCount, setSubmitCount] = useState(0)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitCount((c) => c + 1)
      toast.success('Mesazhi u dërgua me sukses!')
      reset()
    }, 1200)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefon',
      content: '+383 (0) 49 538 435',
      link: 'tel:+38349538435',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@lsf-kosova.com',
      link: 'mailto:info@lsf-kosova.com',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: MapPin,
      title: 'Adresa',
      content: 'Rr. Hermine Lekaj, Prishtina, Kosova 10000',
      link: '#',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Clock,
      title: 'Orari',
      content: 'E hënë – E premte 8:00 – 16:00',
      link: '#',
      color: 'from-orange-500 to-orange-600',
    },
  ]

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900"></div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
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
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full text-orange-600 text-sm font-bold mb-6 border border-orange-300"
                >
                  <Mail className="h-4 w-4" />
                  Kontakti
                </motion.span>
                
                {/* Heading */}
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6"
                >
                  Le të <span className="text-orange-600">Komunikojmë</span>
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
                  Për më shumë informata, na kontaktoni përmes formularit më poshtë ose informacioneve të kontaktit
                </motion.p>
              </div>
            </div>
            
            {/* Accent Line */}
            <div className="absolute left-0 top-1/2 w-2 h-32 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-40 transition-all duration-500 transform -translate-y-1/2"></div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, x: 10 }}
                className="block bg-white rounded-2xl p-6 border-4 border-orange-200 hover:border-orange-300 transition-all duration-300 group shadow-lg"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${info.color} mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <info.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold text-lg mb-2">{info.title}</h3>
                <p className="text-gray-700 group-hover:text-orange-600 transition-colors font-semibold">{info.content}</p>
              </motion.a>
            ))}
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2 bg-white rounded-2xl p-8 border-4 border-orange-200 shadow-2xl"
          >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-gray-900 font-bold mb-2">
                    Emri
                  </label>
                  <input
                    {...register('name')}
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-orange-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                    placeholder="Emri juaj"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-orange-600 font-semibold">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-900 font-bold mb-2">
                    Email
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-orange-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                    placeholder="email@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-orange-600 font-semibold">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-gray-900 font-bold mb-2">
                    Telefon
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-orange-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                    placeholder="+383 XX XXX XXX"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-orange-600 font-semibold">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="subject" className="block text-gray-900 font-bold mb-2">
                    Subjekti
                  </label>
                  <input
                    {...register('subject')}
                    type="text"
                    id="subject"
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-orange-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                    placeholder="Subjekti i mesazhit"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-sm text-orange-600 font-semibold">{errors.subject.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-900 font-bold mb-2">
                  Mesazhi
                </label>
                <textarea
                  {...register('message')}
                  id="message"
                  rows={6}
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-orange-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all resize-none"
                  placeholder="Shkruani mesazhin tuaj këtu..."
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-orange-600 font-semibold">{errors.message.message}</p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-bold flex items-center justify-center hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-orange-400"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Duke dërguar...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" />
                    Dërgo Mesazhin
                  </>
                )}
              </motion.button>
              {isSubmitting === false && submitCount > 0 && (
                <div className="mt-4 p-4 bg-green-50 border-2 border-green-500/50 rounded-xl text-green-700 font-semibold text-center">
                  Mesazhi u dërgua me sukses! Do t'ju kontaktojmë së shpejti.
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact

