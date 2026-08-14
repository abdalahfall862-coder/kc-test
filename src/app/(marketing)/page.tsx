import { Hero } from '@/components/features/hero'
import { FeaturedProducts } from '@/components/features/featured-products'
import { Categories } from '@/components/features/categories'
import { Brands } from '@/components/features/brands'

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Brands />
    </div>
  )
}
