import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import ServicesHero from '@/components/services/ServicesHero'
import ServicesContent from '@/components/services/ServicesContent'

export const metadata = {
  title: 'Shërbime - LSF Kosova',
  description: 'Shërbimet tona profesionale në Light Steel Framing dhe ndërtim',
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <ServicesHero />
      <ServicesContent />
      <Footer />
      <ScrollToTop />
    </main>
  )
}

