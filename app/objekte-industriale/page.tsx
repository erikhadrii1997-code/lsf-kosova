import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import IndustrialObjectsHero from '@/components/products/industrial-objects/IndustrialObjectsHero'
import IndustrialObjectsContent from '@/components/products/industrial-objects/IndustrialObjectsContent'

export const metadata = {
  title: 'Objekte Industriale - LSF Kosova',
  description: 'Çeliku i lehtë apo Light Steel Framing ju mundëson që përveç shtëpive, të ndërtoni edhe objekte industriale, depo apo fabrika sipas dëshirës suaj.',
}

export default function IndustrialObjectsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <IndustrialObjectsHero />
      <IndustrialObjectsContent />
      <Footer />
      <ScrollToTop />
    </main>
  )
}

