
'use client'
import React from 'react';

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowRight, Building2, Wrench, DraftingCompass, Settings } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const ServicesContent = () => {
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
      features: [
        'Dizajn & Planifikim',
        'Prodhim i Komponenteve',
        'Montim & Instalim',
        'Kontroll Cilësie',
      ],
  // image removed
      link: '/services/construction-service-page',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/20',
    },
    {
      icon: DraftingCompass,
      title: 'Projektime',
      description:
        'Realizimi i inxhinieringut strukturorë-statikës dhe dizajnit të detajuar për çdo projekt, duke u siguruar përputhje me standardet më të larta.',
      features: [
        'Dizajn Arkitektural',
        'Inxhinieri Strukturore',
        'Vizualizime 3D',
        'Dokumentacioni Teknik',
      ],
  // image removed
      link: '/services/design',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
    },
    {
      icon: Wrench,
      title: 'Ndërtim Industriale',
      description:
        'Ndërtim i objekteve industriale me teknologjinë e Light Steel Framing, duke ofruar shpejtësi, cilësi dhe qëndrueshmëri.',
      features: [
        'Halla Industriale',
        'Magazina',
        'Fabrika',
        'Objekte Tregtare',
      ],
  // image removed
      link: '/services/industrial',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20',
    },
    {
      icon: Settings,
      title: 'Konsultime',
      description:
        'Shërbime profesionale konsultimi për projektet e ndërtimit, duke ofruar këshilla eksperte dhe zgjidhje të personalizuara.',
      features: [
        'Konsultime Teknike',
        'Analiza Projektesh',
        'Vlerësim Kostoje',
        'Menaxhim Projektesh',
      ],
  // image removed
      link: '/services/consulting',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
    },
  ]

  const [showMainDetails, setShowMainDetails] = React.useState(false);

  // Accordion state for each service card (Projektime, Ndërtim Industriale, Konsultime)
  const [showDetails, setShowDetails] = React.useState([false, false, false]);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900"></div>

      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main LSF Service - Featured */}
        {(() => {
          const mainService = services[0]
          const MainIcon = mainService.icon
          return (
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-24"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="w-full"
                >
                  <div className="relative w-full max-w-2xl mx-auto overflow-hidden rounded-3xl shadow-2xl border-4 border-orange-200">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src="https://lsf-kosova.com/wp-content/uploads/2023/01/11-900x600.png"
                        alt="Light Steel Framing"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"></div>
                    </div>

                    <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-sm text-gray-900 font-semibold px-4 py-2 rounded-full border border-orange-300 shadow-lg">
                      Light Steel Framing
                    </div>

                    <div className="absolute -top-6 -left-6 w-20 h-20 bg-orange-500/20 rounded-full blur-2xl" aria-hidden="true"></div>
                    <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-orange-400/20 rounded-full blur-2xl" aria-hidden="true"></div>
                  </div>
                </motion.div>

                {/* Content with Premium White Design */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="relative group"
                >
                  {/* Outer Glow Effect */}
                  <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Main White Frame */}
                  <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-orange-200 p-6 md:p-8 group-hover:border-orange-300 transition-all duration-500">
                    {/* Decorative Corner Elements */}
                    <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-orange-500/30 rounded-tl-lg"></div>
                    <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-orange-500/30 rounded-tr-lg"></div>
                    <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-orange-500/30 rounded-bl-lg"></div>
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-orange-500/30 rounded-br-lg"></div>
                    
                    {/* Content */}
                    <div className="relative z-10">
                      {/* Elegant Header */}
                      <div className="mb-8 text-center">
                        <div className="inline-flex items-center justify-center gap-5 mb-5">
                          <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                            <MainIcon className="h-10 w-10 text-white" />
                          </div>
                          <div className="h-16 w-1 bg-gradient-to-b from-orange-500 via-orange-600 to-orange-500 rounded-full"></div>
                          <div className="text-left">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
                              {mainService.title}
                            </h2>
                          </div>
                        </div>
                        <div className="w-40 h-2 bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 rounded-full mx-auto shadow-lg"></div>
                      </div>
                      
                      {/* Text Content */}
                      <div className="mb-8">
                        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-orange-100/50 shadow-inner">
                          <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                            Prodhimi i komponenteve nga çeliku i lehtë për ndërtimin e projekteve industriale dhe rezidenciale, duke filluar me planifikim dizajnim dhe implementimin.
                          </p>
                        </div>
                      </div>
                      
                      {/* Features */}
                      <div className="mb-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {mainService.features.map((feature, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: -20 }}
                              animate={inView ? { opacity: 1, x: 0 } : {}}
                              transition={{ duration: 0.4, delay: 0.5 + idx * 0.1 }}
                              whileHover={{ scale: 1.02, x: 5 }}
                              className="flex items-center bg-gradient-to-r from-orange-50 to-white rounded-xl p-4 border-2 border-orange-200 shadow-md hover:border-orange-400 hover:shadow-lg transition-all duration-300 group/feature"
                            >
                              <div className="w-4 h-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full mr-4 flex-shrink-0 group-hover/feature:scale-125 transition-transform duration-300"></div>
                              <span className="text-gray-800 font-semibold text-base md:text-lg">{feature}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                      
                      {/* CTA Button */}
                      <div className="text-center pt-4">
                        <button
                          type="button"
                          onClick={() => setShowMainDetails((prev) => !prev)}
                          className="inline-flex items-center px-12 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-bold text-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 group"
                          aria-expanded={showMainDetails}
                          aria-controls="main-lsf-details"
                        >
                          <span>Më shumë detaje</span>
                          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>

                      {/* Accordion Content for Main Service */}
                      {showMainDetails && (
                        <div
                          id="main-lsf-details"
                          className="mt-8 bg-orange-50 border border-orange-200 rounded-2xl p-6 text-left shadow-lg animate-fade-in"
                        >
                          <h3 className="text-2xl font-bold text-orange-600 mb-2">Çfarë është Light Steel Framing?</h3>
                          <p className="text-gray-800 mb-4">
                            Light Steel Framing (LSF) është një teknologji moderne ndërtimi që përdor profile të lehta çeliku të galvanizuar për të krijuar struktura të qëndrueshme, të sigurta dhe shumë të shpejta për t'u montuar. Kjo metodë është ideale për ndërtesa rezidenciale, industriale dhe komerciale, duke ofruar fleksibilitet të lartë në dizajn dhe efikasitet të jashtëzakonshëm energjetik.
                          </p>
                          <h4 className="text-lg font-semibold text-orange-600 mb-2">Avantazhet kryesore të LSF:</h4>
                          <ul className="list-disc pl-6 text-gray-800 space-y-1 mb-4">
                            <li>Shpejtësi e lartë ndërtimi dhe montimi</li>
                            <li>Qëndrueshmëri dhe jetëgjatësi e strukturës</li>
                            <li>Rezistencë ndaj zjarrit, lagështisë dhe tërmeteve</li>
                            <li>Izolim i lartë termik dhe akustik</li>
                            <li>Kosto të optimizuara dhe mirëmbajtje minimale</li>
                          </ul>
                          <h4 className="text-lg font-semibold text-orange-600 mb-2">Pse të zgjidhni LSF për projektin tuaj?</h4>
                          <p className="text-gray-700 mb-2">
                            LSF është zgjedhja ideale për ata që kërkojnë ndërtim të shpejtë, të sigurt dhe me standarde të larta evropiane. Ekipi ynë ofron zgjidhje të personalizuara nga dizajni deri te implementimi, duke garantuar cilësi maksimale në çdo fazë të projektit.
                          </p>
                          <p className="text-gray-700">Na kontaktoni për konsultim falas dhe ofertë të detajuar për projektin tuaj!</p>
                        </div>
                      )}
                      
                      {/* Accent Line */}
                      <div className="absolute left-0 top-1/2 w-2 h-40 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-48 transition-all duration-500 transform -translate-y-1/2"></div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )
        })()}

        {/* Other Services Grid - White and Orange Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.slice(1).map((service, index) => {
            const ServiceIcon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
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

                    {/* CTA: Accordion Button */}
                    <div className="text-center pt-2">
                      <button
                        type="button"
                        onClick={() => setShowDetails(arr => arr.map((v, i) => i === index ? !v : v))}
                        className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-bold text-sm md:text-base hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 group/btn"
                        aria-expanded={showDetails[index]}
                        aria-controls={`service-details-${index}`}
                      >
                        <span>{showDetails[index] ? 'Mbyll detajet' : 'Më shumë detaje'}</span>
                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>

                    {/* Accordion Content for Service */}
                    {showDetails[index] && (
                      <div
                        id={`service-details-${index}`}
                        className="mt-6 bg-orange-50 border border-orange-200 rounded-2xl p-5 text-left shadow-lg animate-fade-in"
                      >
                        {index === 0 && (
                          <>
                            <h4 className="text-xl font-bold text-orange-600 mb-2">Light Steel Framing – Teknologji Moderne</h4>
                            <p className="text-gray-800 mb-4">
                              Light Steel Framing (LSF) është një sistem inovativ ndërtimi që përdor profile të lehta çeliku të galvanizuar për të krijuar struktura të forta, të qëndrueshme dhe të shpejta për t’u montuar. Kjo teknologji është ideale për ndërtesa rezidenciale, industriale dhe komerciale, duke ofruar fleksibilitet të lartë në dizajn dhe efikasitet energjetik.
                            </p>
                            <h5 className="text-lg font-semibold text-orange-600 mb-2">Përfitimet kryesore:</h5>
                            <ul className="list-disc pl-6 text-gray-800 space-y-1 mb-4">
                              <li>Shpejtësi ndërtimi dhe montimi</li>
                              <li>Qëndrueshmëri dhe jetëgjatësi</li>
                              <li>Rezistencë ndaj zjarrit dhe tërmeteve</li>
                              <li>Izolim i lartë termik dhe akustik</li>
                              <li>Kosto të optimizuara</li>
                            </ul>
                            <p className="text-gray-700">Na kontaktoni për të zbuluar si LSF mund të përmirësojë projektin tuaj!</p>
                          </>
                        )}
                        {index === 1 && (
                          <>
                            <h4 className="text-xl font-bold text-orange-600 mb-2">Projektime – Zgjidhje të Personalizuara</h4>
                            <p className="text-gray-800 mb-4">
                              Ofrojmë projektim të plotë arkitekturor dhe inxhinierik për çdo lloj ndërtese. Ekipi ynë realizon analiza të avancuara strukturore, vizualizime 3D dhe dokumentacion të detajuar teknik për të siguruar që çdo projekt të jetë unik, funksional dhe në përputhje me standardet më të larta.
                            </p>
                            <h5 className="text-lg font-semibold text-orange-600 mb-2">Shërbimet tona përfshijnë:</h5>
                            <ul className="list-disc pl-6 text-gray-800 space-y-1 mb-4">
                              <li>Dizajn arkitektural dhe urbanistik</li>
                              <li>Inxhinieri strukturore dhe statikë</li>
                              <li>Vizualizime 3D dhe renderime</li>
                              <li>Dokumentacion i plotë për leje ndërtimi</li>
                            </ul>
                            <p className="text-gray-700">Kërkoni një konsultim falas për projektin tuaj të ardhshëm!</p>
                          </>
                        )}
                        {index === 2 && (
                          <>
                            <h4 className="text-xl font-bold text-orange-600 mb-2">Ndërtim Industriale – Cilësi dhe Shpejtësi</h4>
                            <p className="text-gray-800 mb-4">
                              Specializohemi në ndërtimin e objekteve industriale si halla, magazina dhe fabrika duke përdorur teknologjinë LSF. Ofrimi i zgjidhjeve të personalizuara, montim të shpejtë dhe standarde të larta sigurie është prioriteti ynë.
                            </p>
                            <h5 className="text-lg font-semibold text-orange-600 mb-2">Çfarë ofrojmë:</h5>
                            <ul className="list-disc pl-6 text-gray-800 space-y-1 mb-4">
                              <li>Projektim dhe ndërtim të hallave industriale</li>
                              <li>Magazina dhe fabrika të përshtatura</li>
                              <li>Objekte tregtare dhe logjistike</li>
                              <li>Montim të shpejtë dhe efikas</li>
                            </ul>
                            <p className="text-gray-700">Na kontaktoni për ofertë të personalizuar dhe konsultim profesional!</p>
                          </>
                        )}
                        {index === 3 && (
                          <>
                            <h4 className="text-xl font-bold text-orange-600 mb-2">Konsultime – Ekspertizë për Çdo Projekt</h4>
                            <p className="text-gray-800 mb-4">
                              Ofrojmë konsultime të specializuara për të gjitha fazat e projektit tuaj të ndërtimit: nga analiza fillestare, vlerësimi i kostove, deri te menaxhimi i plotë i projektit. Ekspertët tanë ju ndihmojnë të merrni vendime të informuara dhe të arrini rezultate optimale.
                            </p>
                            <h5 className="text-lg font-semibold text-orange-600 mb-2">Fushat kryesore të konsultimit:</h5>
                            <ul className="list-disc pl-6 text-gray-800 space-y-1 mb-4">
                              <li>Konsultime teknike dhe inxhinierike</li>
                              <li>Analiza të detajuara të projekteve</li>
                              <li>Vlerësim i kostove dhe optimizim buxheti</li>
                              <li>Menaxhim i projekteve nga A në Zh</li>
                            </ul>
                            <p className="text-gray-700">Na kontaktoni për të përfituar nga ekspertiza jonë dhe për të siguruar suksesin e projektit tuaj!</p>
                          </>
                        )}
                      </div>
                    )}

                    {/* Accent Line */}
                    <div className="absolute left-0 top-1/2 w-2 h-24 bg-gradient-to-b from-orange-500 to-orange-600 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-32 transition-all duration-500 transform -translate-y-1/2"></div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  )
}

export default ServicesContent

