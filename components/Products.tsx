'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Home, Truck, Factory, ArrowRight, Check } from 'lucide-react'
import { useState, useEffect } from 'react'
import Image from 'next/image'

const Products = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [orderOpen, setOrderOpen] = useState<number | null>(null);
  const [form, setForm] = useState({ email: '', phone: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  // Accordion state for each product card
  const [showDetails, setShowDetails] = useState([false, false, false]);
  // Robust mobile detection
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);


  function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
  setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    // Here you would send the email via API or service
    // For now, just log the data
    console.log({ ...form, product: products[orderOpen!].title });
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setTimeout(() => {
        setOrderOpen(null);
        setSuccess(false);
        setForm({ email: '', phone: '' });
      }, 2000);
    }, 1200);
  }

  const products = [
    {
      icon: Home,
      title: 'Shtëpi Vikendi',
      description: 'Shtëpi moderne dhe komode për pushime, të dizajnuara me teknologjinë Light Steel Framing për komfort maksimal dhe qëndrueshmëri.',
      features: [
        'Dizajn Modern',
        'Montim i Shpejtë',
        'Efikasitet Energetik',
        'Cilësi e Lartë',
        'Çmim Konkurrues',
      ],
      price: 'Nga €15,000',
      image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/9-1-900x600.png',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Truck,
      title: 'Shtëpi Mobile',
      description: 'Shtëpi mobile të përshtatshme për çdo vend, të lehta për transportim dhe montim, ideale për zgjidhje fleksibël të strehimit.',
      features: [
        'Portabilitet',
        'Montim i Shpejtë',
        'Më Pak Mbetje',
        'Dizajn Fleksibël',
        'Transport i Lehtë',
      ],
      price: 'Nga €12,000',
      image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/13-900x600.png',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Factory,
      title: 'Objekte Industriale',
      description: 'Halla dhe objekte industriale të mëdha, të ndërtuara me teknologjinë e Light Steel Framing për qëndrueshmëri dhe funksionalitet.',
      features: [
        'Hapësira të Mëdha',
        'Qëndrueshmëri',
        'Kosto Efikase',
        'Montim i Shpejtë',
        'Funksionalitet',
      ],
      price: 'Nga €50,000',
      image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/industrial-agricultural-warehouses-farms-on-light-structure-781x521.jpg',
      color: 'from-orange-500 to-red-500',
    },
  ];
      {/* Order Modal */}
      {orderOpen !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm md:max-w-md relative animate-fadeInUp overflow-hidden">
            <button
              className="absolute top-4 right-4 text-black hover:text-orange-600 text-2xl font-bold"
              onClick={() => setOrderOpen(null)}
              aria-label="Mbyll"
            >
              ×
            </button>
            <h3 className="text-2xl font-bold text-primary-600 mb-2">Porosit për: {products[orderOpen].title}</h3>
            <p className="text-gray-600 mb-6">Plotësoni të dhënat tuaja dhe ne do t'ju kontaktojmë sa më shpejt.</p>
            {success ? (
              <div className="text-green-600 font-semibold text-center py-8">Kërkesa u dërgua me sukses!</div>
            ) : (
              <form className="space-y-4 w-full" onSubmit={handleSubmit}>
                 {/* Emri and Mbiemri fields removed as requested */}
                 <input
                   type="email"
                   name="email"
                   placeholder="Email"
                   className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:border-primary-500 outline-none"
                   value={form.email}
                   onChange={handleInput}
                   required
                 />
                 <input
                   type="tel"
                   name="phone"
                   placeholder="Telefoni"
                   className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:border-primary-500 outline-none"
                   value={form.phone}
                   onChange={handleInput}
                   required
                 />
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg py-3 font-bold text-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-300 mt-2 disabled:opacity-60"
                  disabled={submitting}
                >
                  {submitting ? 'Duke dërguar...' : 'Dërgo Kërkesën'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

  return (
    <section ref={ref} className="py-24 px-4 md:px-8 max-w-7xl mx-auto relative">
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
  className="text-lg md:text-xl lg:text-2xl text-white max-w-3xl mx-auto leading-relaxed font-extrabold mb-16 drop-shadow-lg"
      >
        Ofertojmë një gamë të gjerë produktesh për të plotësuar nevojat e ndryshme të ndërtimit
      </motion.p>
      {/* Products Grid */}
      <div className="space-y-16">
        {products.map((product, index) => {
          const ProductIcon = product.icon;
          const isMainProduct = product.price === 'Nga €15,000' || product.price === 'Nga €12,000' || product.price === 'Nga €50,000';
          if (isMobile && isMainProduct) {
            return (
              <div key={index} className="flex flex-col items-center gap-8 py-8">
                <div className="w-full flex justify-center">
                  <Image
                    src={product.image}
                    alt={product.title}
                    width={350}
                    height={220}
                    className="object-cover rounded-lg border border-gray-200 shadow-md"
                  />
                </div>
                <div className="w-full max-w-md mx-auto text-center">
                  <h3 className="text-2xl font-bold mb-2">{product.title}</h3>
                  <div className="text-orange-600 font-bold mb-2">{product.price}</div>
                  <p className="text-gray-700 mb-4">{product.description}</p>
                  <ul className="list-disc pl-6 text-gray-800 space-y-1 mb-4 text-left">
                    {product.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                  <button
                    className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-3 rounded-full font-bold text-lg shadow-md"
                    onClick={() => setOrderOpen(index)}
                  >
                    Porosit Tani
                  </button>
                </div>
              </div>
            );
          } else {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}
              >
                {/* Image Section */}
                <div className="flex-1">
                  <div className="relative group">
                    <div className="relative transform group-hover:scale-[1.01] transition-all duration-500 ease-out">
                      <div className="relative bg-white rounded-2xl shadow-2xl border-4 border-gray-100 p-4">
                        <div className="relative rounded-xl overflow-hidden">
                          <div className="relative w-full h-60 sm:h-80 md:h-96 border-2 border-gray-200 rounded-xl overflow-hidden">
                            <Image
                              src={product.image}
                              alt={product.title}
                              width={900}
                              height={600}
                              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                            <div className="absolute inset-4">
                              <div className="absolute top-0 left-0 w-10 h-10 border-l-4 border-t-4 border-white group-hover:border-primary-500 transition-colors duration-400"></div>
                              <div className="absolute top-0 right-0 w-10 h-10 border-r-4 border-t-4 border-white group-hover:border-primary-500 transition-colors duration-400"></div>
                              <div className="absolute bottom-0 left-0 w-10 h-10 border-l-4 border-b-4 border-white group-hover:border-primary-500 transition-colors duration-400"></div>
                              <div className="absolute bottom-0 right-0 w-10 h-10 border-r-4 border-b-4 border-white group-hover:border-primary-500 transition-colors duration-400"></div>
                            </div>
                            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-white/95 backdrop-blur-sm border-2 border-primary-500 text-primary-600 px-4 sm:px-6 py-2 sm:py-3 rounded-full font-bold text-base sm:text-lg shadow-xl group-hover:scale-110 transition-transform duration-300">
                              {product.price}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute -left-2 top-1/2 w-2 h-20 bg-primary-500 rounded-full opacity-80 group-hover:opacity-100 group-hover:h-24 transition-all duration-400 transform -translate-y-1/2"></div>
                      <div className="absolute -right-2 bottom-1/4 w-2 h-16 bg-gradient-to-t from-primary-500 to-primary-600 rounded-full opacity-70 group-hover:opacity-100 group-hover:w-3 group-hover:h-20 transition-all duration-500 shadow-md"></div>
                    </div>
                  </div>
                </div>
                {/* Content Section */}
                <div className="flex-1 space-y-6">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                    <div className="relative bg-white rounded-3xl p-8 shadow-2xl border-4 border-gray-100 group-hover:border-primary-200 transition-all duration-500">
                      <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-primary-500/30 rounded-tl-lg"></div>
                      <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-primary-500/30 rounded-tr-lg"></div>
                      <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-primary-500/30 rounded-bl-lg"></div>
                      <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-primary-500/30 rounded-br-lg"></div>
                      <div className="relative z-10">
                        <div className="text-center mb-8">
                          <div className="inline-flex items-center justify-center mb-4">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg mb-4">
                              <ProductIcon className="h-8 w-8 text-white" />
                            </div>
                          </div>
                          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">{product.title}</h3>
                          <div className="w-24 h-1.5 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full mx-auto mb-6"></div>
                          <p className="text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto">{product.description}</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                          {product.features.map((feature, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: -20 }}
                              animate={inView ? { opacity: 1, x: 0 } : {}}
                              transition={{ duration: 0.4, delay: idx * 0.1 }}
                              whileHover={{ scale: 1.02, x: 5 }}
                              className="flex items-center bg-gradient-to-r from-gray-50 to-white rounded-xl p-5 border-2 border-gray-200 shadow-md hover:border-primary-300 hover:shadow-lg transition-all duration-300 group/feature"
                            >
                              <div className="w-4 h-4 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full mr-4 flex-shrink-0 group-hover/feature:scale-125 transition-transform duration-300"></div>
                              <span className="text-gray-800 font-semibold text-lg">{feature}</span>
                            </motion.div>
                          ))}
                        </div>
                        <div className="pt-4 text-center flex flex-col md:flex-row gap-4 justify-center">
                          <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-12 py-4 rounded-full font-bold text-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-300 flex items-center gap-3 shadow-xl hover:shadow-2xl mx-auto"
                            onClick={() => setOrderOpen(index)}
                          >
                            Porosit Tani
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                          </motion.button>
                          {!(isMobile && isMainProduct) && (
                            <button
                              type="button"
                              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 flex items-center gap-2 shadow-xl hover:shadow-2xl mx-auto"
                              onClick={() => setShowDetails(arr => arr.map((v, i) => i === index ? !v : v))}
                              aria-expanded={showDetails[index]}
                              aria-controls={`product-details-${index}`}
                            >
                              Më shumë
                              <ArrowRight className="h-5 w-5 transition-transform" />
                            </button>
                          )}
                        </div>
                        {(showDetails[index] || (isMobile && isMainProduct)) && (
                          <div
                            id={`product-details-${index}`}
                            className="mt-6 bg-orange-50 border border-orange-200 rounded-2xl p-6 text-left shadow-lg animate-fade-in"
                          >
                            {/* Details content as before */}
                            {index === 0 && (
                              <>
                                <h4 className="text-xl font-bold text-orange-600 mb-2">Shtëpi Vikendi – Pushime me Stil</h4>
                                <p className="text-gray-800 mb-4">
                                  Shtëpitë tona vikendi janë të dizajnuara për të ofruar relaks maksimal, komoditet dhe estetikë moderne. Çdo projekt është unik dhe përshtatet sipas kërkesave të klientit, duke përdorur teknologjinë Light Steel Framing për qëndrueshmëri dhe izolim të lartë.
                                </p>
                                <h5 className="text-lg font-semibold text-orange-600 mb-2">Karakteristikat kryesore:</h5>
                                <ul className="list-disc pl-6 text-gray-800 space-y-1 mb-4">
                                  <li>Dizajn i personalizuar dhe hapësira funksionale</li>
                                  <li>Izolim termik dhe akustik për çdo stinë</li>
                                  <li>Materiale të qëndrueshme dhe ekologjike</li>
                                  <li>Montim i shpejtë dhe mirëmbajtje minimale</li>
                                </ul>
                                <p className="text-gray-700">Na kontaktoni për të parë modelet tona dhe për të marrë ofertë të personalizuar për pushimet tuaja!</p>
                              </>
                            )}
                            {index === 1 && (
                              <>
                                <h4 className="text-xl font-bold text-orange-600 mb-2">Shtëpi Mobile – Lëvizshmëri dhe Fleksibilitet</h4>
                                <p className="text-gray-800 mb-4">
                                  Shtëpitë mobile janë zgjidhja ideale për ata që kërkojnë strehim të lëvizshëm, të lehtë për transport dhe të përshtatshëm për çdo ambient. Ofron komoditet, siguri dhe mundësi personalizimi të plotë.
                                </p>
                                <h5 className="text-lg font-semibold text-orange-600 mb-2">Përparësitë e shtëpive mobile:</h5>
                                <ul className="list-disc pl-6 text-gray-800 space-y-1 mb-4">
                                  <li>Transport i lehtë dhe montim i shpejtë</li>
                                  <li>Dizajn fleksibël sipas nevojave tuaja</li>
                                  <li>Izolim i mirë dhe efikasitet energjetik</li>
                                  <li>Çmim i arsyeshëm dhe cilësi e garantuar</li>
                                </ul>
                                <p className="text-gray-700">Kontaktoni për të zbuluar modelet tona të shtëpive mobile dhe për të marrë këshillim profesional!</p>
                              </>
                            )}
                            {index === 2 && (
                              <>
                                <h4 className="text-xl font-bold text-orange-600 mb-2">Objekte Industriale – Hapësira të Mëdha dhe të Sigurta</h4>
                                <p className="text-gray-800 mb-4">
                                  Ndërtojmë halla, magazina dhe objekte industriale të dimensioneve të ndryshme duke përdorur teknologjinë më të avancuar të çelikut të lehtë. Çdo projekt është i optimizuar për funksionalitet, siguri dhe efikasitet maksimal.
                                </p>
                                <h5 className="text-lg font-semibold text-orange-600 mb-2">Çfarë përfitojnë klientët tanë:</h5>
                                <ul className="list-disc pl-6 text-gray-800 space-y-1 mb-4">
                                  <li>Projektim dhe ndërtim sipas standardeve evropiane</li>
                              </p>
                              <h5 className="text-lg font-semibold text-orange-600 mb-2">Çfarë përfitojnë klientët tanë:</h5>
                              <ul className="list-disc pl-6 text-gray-800 space-y-1 mb-4">
                                <li>Projektim dhe ndërtim sipas standardeve evropiane</li>
                                <li>Qëndrueshmëri dhe jetëgjatësi e strukturës</li>
                                <li>Montim i shpejtë dhe kosto të optimizuara</li>
                                <li>Mbështetje teknike gjatë gjithë procesit</li>
                              </ul>
                              <p className="text-gray-700">Na kontaktoni për të marrë ofertë të detajuar dhe për të vizituar projektet tona të realizuara!</p>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                    {/* Accent Line */}
                    <div className="absolute left-0 top-1/2 w-1.5 h-24 bg-gradient-to-b from-primary-500 to-primary-600 rounded-r-full transform -translate-y-1/2 opacity-60 group-hover:opacity-100 group-hover:h-32 transition-all duration-500"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      {/* Order Modal */}
      {orderOpen !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md relative animate-fadeInUp">
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-primary-500 text-2xl font-bold"
              onClick={() => setOrderOpen(null)}
              aria-label="Mbyll"
            >
              ×
            </button>
            <h3 className="text-2xl font-bold text-primary-600 mb-2">Porosit për: {typeof orderOpen === 'number' ? products[orderOpen].title : ''}</h3>
            <p className="text-gray-600 mb-6">Plotësoni të dhënat tuaja dhe ne do t'ju kontaktojmë sa më shpejt.</p>
            {success ? (
              <div className="text-green-600 font-semibold text-center py-8">Kërkesa u dërgua me sukses!</div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:border-primary-500 outline-none"
                  value={form.email}
                  onChange={handleInput}
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Telefoni"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:border-primary-500 outline-none"
                  value={form.phone}
                  onChange={handleInput}
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg py-3 font-bold text-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-300 mt-2 disabled:opacity-60"
                  disabled={submitting}
                >
                  {submitting ? 'Duke dërguar...' : 'Dërgo Kërkesën'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}


export default Products

