import { Suspense } from 'react'
import { AdminProductsClient } from '@/components/features/admin-products-client'
import { Loading } from '@/components/ui/loading'

export default function AdminProductsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<Loading />}>
        <AdminProductsClient />
      </Suspense>
    </div>
  )
}
