import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: {
    default: 'Fall et Frere - Optique de Luxe',
    template: '%s | Fall et Frere'
  },
  description: 'Fall et Frere - Maison d\'optique de luxe depuis 1987. Lunettes de vue et de soleil des plus grandes maisons internationales.',
  keywords: ['lunettes', 'optique', 'luxury', 'vue', 'soleil', 'montures', 'verres', 'ray-ban', 'gucci', 'dior'],
  authors: [{ name: 'Fall et Frere' }],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://fall-et-frere.com',
    title: 'Fall et Frere - Optique de Luxe',
    description: 'Maison d\'optique de luxe. Lunettes de vue et de soleil des plus grandes maisons.',
    siteName: 'Fall et Frere',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning className={inter.variable}>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
