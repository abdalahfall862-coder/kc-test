import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { MarketingLayout } from '@/app/(marketing)/layout'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Lunetterie - Optique en ligne',
    template: '%s | Lunetterie'
  },
  description: 'Découvrez notre collection de lunettes de vue et de soleil. Qualité premium, style unique.',
  keywords: ['lunettes', 'optique', 'vue', 'soleil', 'montures', 'verres'],
  authors: [{ name: 'Lunetterie' }],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://lunetterie.com',
    title: 'Lunetterie - Optique en ligne',
    description: 'Découvrez notre collection de lunettes de vue et de soleil.',
    siteName: 'Lunetterie',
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
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <MarketingLayout>
          {children}
        </MarketingLayout>
      </body>
    </html>
  )
}
