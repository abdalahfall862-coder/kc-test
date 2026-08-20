import { Suspense } from 'react'
import { Header } from '@/components/layouts/header'
import { Footer } from '@/components/layouts/footer'
import { Loading } from '@/components/ui/loading'

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<Loading />}>
          {children}
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
