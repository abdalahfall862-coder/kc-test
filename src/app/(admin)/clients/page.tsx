import { Suspense } from 'react'
import { AdminClientsClient } from '@/components/features/admin-clients-client'
import { Loading } from '@/components/ui/loading'

export default function AdminClientsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<Loading />}>
        <AdminClientsClient />
      </Suspense>
    </div>
  )
}
