import { Header } from '@/components/layouts/header'
import { Footer } from '@/components/layouts/footer'
import { Suspense } from 'react'

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16 lg:pt-20">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="flex flex-col items-center gap-3">
              <div className="w-7 h-7 border-[1.5px] border-border border-t-gold animate-spin rounded-full" />
              <p className="text-[11px] text-muted-foreground tracking-[0.2em] uppercase">Chargement...</p>
            </div>
          </div>
        }>
          {children}
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
