import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import GalleryHero from '@/components/gallery/GalleryHero'
import GalleryContent from '@/components/gallery/GalleryContent'

export const metadata = {
  title: 'Galeri - LSF Kosova',
  description: 'Shihni projektet dhe punimet tona të ndërtimit me Light Steel Framing',
}

export default function GalleryPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <GalleryHero />
      <GalleryContent />
      <Footer />
      <ScrollToTop />
    </main>
  )
}

