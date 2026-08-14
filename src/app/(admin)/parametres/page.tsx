import { Suspense } from 'react'
import { AdminSettingsClient } from '@/components/features/admin-settings-client'
import { Loading } from '@/components/ui/loading'

export default function AdminSettingsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<Loading />}>
        <AdminSettingsClient />
      </Suspense>
    </div>
  )
}
