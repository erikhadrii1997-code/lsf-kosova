import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import MobileHomesHero from '@/components/products/mobile-homes/MobileHomesHero'
import MobileHomesContent from '@/components/products/mobile-homes/MobileHomesContent'

export const metadata = {
  title: 'Shtëpi Mobile - LSF Kosova',
  description: 'Shtëpi pa leje ndërtimi, me teknologji inovative, ndërtim i shpejtë dhe i lirë duke filluar nga 13,500€',
}

export default function MobileHomesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <MobileHomesHero />
      <MobileHomesContent />
      <Footer />
      <ScrollToTop />
    </main>
  )
}

