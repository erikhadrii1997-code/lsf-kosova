import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import AboutHero from '@/components/about/AboutHero'
import AboutContent from '@/components/about/AboutContent'
import TeamSection from '@/components/about/TeamSection'
import PartnershipSection from '@/components/about/PartnershipSection'
import ContactCTA from '@/components/about/ContactCTA'

export const metadata = {
  title: 'Rreth neve - LSF Kosova',
  description: 'Mësoni më shumë rreth LSF Kosova, ekipit tonë dhe vlerave tona',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <AboutHero />
      <AboutContent />
      <TeamSection />
      <PartnershipSection />
      <ContactCTA />
      <Footer />
      <ScrollToTop />
    </main>
  )
}

