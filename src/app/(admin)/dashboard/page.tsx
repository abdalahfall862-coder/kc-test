import { Suspense } from 'react'
import { AdminDashboard } from '@/components/features/admin-dashboard'
import { Loading } from '@/components/ui/loading'

export default function AdminDashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<Loading />}>
        <AdminDashboard />
      </Suspense>
    </div>
  )
}
