import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import ContactHero from '@/components/contact/ContactHero'
import ContactContent from '@/components/contact/ContactContent'

export const metadata = {
  title: 'Kontakti - LSF Kosova',
  description: 'Na kontaktoni për çdo pyetje ose informacion rreth shërbimeve tona',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <ContactHero />
      <ContactContent />
      <Footer />
      <ScrollToTop />
    </main>
  )
}

