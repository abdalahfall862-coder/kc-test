import { Suspense } from 'react'
import { Loading } from '@/components/ui/loading'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-screen flex flex-col">
      <main className="flex-1">
        <Suspense fallback={<Loading />}>
          {children}
        </Suspense>
      </main>
    </div>
  )
}
