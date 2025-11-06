import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import ProductsHero from '@/components/products/ProductsHero'
import ProductsContent from '@/components/products/ProductsContent'

export const metadata = {
  title: 'Produktet - LSF Kosova',
  description: 'Zgjidhje inovative për ndërtim - Shtëpi Vikendi, Shtëpi Mobile dhe Objekte Industriale',
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <ProductsHero />
      <ProductsContent />
      <Footer />
      <ScrollToTop />
    </main>
  )
}

