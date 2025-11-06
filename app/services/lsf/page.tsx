import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import LSFHero from '@/components/services/lsf/LSFHero'
import LSFContent from '@/components/services/lsf/LSFContent'

export const metadata = {
  title: 'Light Steel Framing - LSF Kosova',
  description: 'Aktiviteti ynë kryesor është prodhimi i LSFs (Light Steel Framing), komponenteve nga çeliku i lehtë, për ndërtimin e projekteve industriale dhe rezidenciale.',
}

export default function LFSPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <LSFHero />
      <LSFContent />
      <Footer />
      <ScrollToTop />
    </main>
  )
}
