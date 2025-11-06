import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import VacationHomesHero from '@/components/products/vacation-homes/VacationHomesHero'
import VacationHomesContent from '@/components/products/vacation-homes/VacationHomesContent'

export const metadata = {
  title: 'Shtëpi Vikendi - LSF Kosova',
  description: 'Shtëpi pa leje ndërtimi, me teknologji inovative, ndërtim i shpejtë dhe i lirë duke filluar nga 13,500€',
}

export default function VacationHomesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <VacationHomesHero />
      <VacationHomesContent />
      <Footer />
      <ScrollToTop />
    </main>
  )
}

