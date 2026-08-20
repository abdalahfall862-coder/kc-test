import { Suspense } from 'react'
import { Loading } from '@/components/ui/loading'
import { Header } from '@/components/layouts/header'
import { Footer } from '@/components/layouts/footer'

export default function AccountLayout({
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
