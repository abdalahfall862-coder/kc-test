import { Suspense } from 'react'
import { AdminOrdersClient } from '@/components/features/admin-orders-client'
import { Loading } from '@/components/ui/loading'

export default function AdminOrdersPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<Loading />}>
        <AdminOrdersClient />
      </Suspense>
    </div>
  )
}
