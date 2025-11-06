import type { Metadata } from 'next'
import { Montserrat, Raleway, Poppins } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

const raleway = Raleway({
  subsets: ['latin'],
  variable: '--font-raleway',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'LSF Kosova - Light Steel Framing Construction',
  description: 'Ndërtojmë të ardhmen tuaj me Light Steel Framing. Inovacion, siguri dhe investim në çdo projekt.',
  keywords: 'LSF, Light Steel Framing, Construction, Kosova, Ndërtim',
  authors: [{ name: 'LSF Kosova' }],
  openGraph: {
    title: 'LSF Kosova - Light Steel Framing Construction',
    description: 'Ndërtojmë të ardhmen tuaj me Light Steel Framing',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
      <html lang="sq" className="scroll-smooth">
        <body className={`${montserrat.variable} ${raleway.variable} ${poppins.variable} font-sans antialiased`}>
        {children}
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1f2937',
              color: '#fff',
            },
          }}
        />
      </body>
    </html>
  )
}

