import { Suspense } from 'react'
import { Loading } from '@/components/ui/loading'
import { ProductGrid } from '@/components/features/product-grid'
import { ProductFilters } from '@/components/features/product-filters'

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; shape?: string; material?: string; color?: string; minPrice?: string; maxPrice?: string; sort?: string }>
}) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-64 shrink-0">
          <ProductFilters />
        </aside>
        <div className="flex-1">
          <Suspense fallback={<Loading />}>
            <ProductGrid />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
