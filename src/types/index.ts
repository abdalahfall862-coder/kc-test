export type Role = 'CUSTOMER' | 'ADMIN' | 'STAFF'

export type FrameShape =
  | 'ROUND'
  | 'SQUARE'
  | 'CAT_EYE'
  | 'RECTANGLE'
  | 'OVAL'
  | 'WAYFARER'
  | 'AVIATOR'
  | 'CLUBMASTER'

export type FrameMaterial =
  | 'ACETATE'
  | 'METAL'
  | 'TITANIUM'
  | 'PLASTIC'
  | 'TR90'
  | 'WOOD'
  | 'STAINLESS_STEEL'

export type LensType =
  | 'SINGLE_VISION'
  | 'PROGRESSIVE'
  | 'BIFOCAL'
  | 'READING'
  | 'SUN'
  | 'BLUE_LIGHT'

export type LensMaterial = 'CR39' | 'POLYCARBONATE' | 'HIGH_INDEX' | 'GLASS' | 'TRIVEX'

export type Gender = 'MEN' | 'WOMEN' | 'UNISEX' | 'KIDS'

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REFUNDED'

export type PrescriptionType = 'GLASSES' | 'CONTACTS'

export type EyeSide = 'RIGHT' | 'LEFT'

export type DiscountType = 'PERCENTAGE' | 'FIXED_AMOUNT'

export interface User {
  id: string
  email: string
  name?: string
  image?: string
  role: Role
  emailVerified?: Date
  createdAt: Date
  updatedAt: Date
}

export interface Address {
  id: string
  userId: string
  street: string
  city: string
  postalCode: string
  country: string
  isDefault: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image?: string
  parentId?: string
  createdAt: Date
  updatedAt: Date
}

export interface Brand {
  id: string
  name: string
  slug: string
  logo?: string
  createdAt: Date
  updatedAt: Date
}

export interface Product {
  id: string
  name: string
  slug: string
  description?: string
  price: number
  compareAtPrice?: number
  sku: string
  stock: number
  isActive: boolean
  isFeatured: boolean
  categoryId: string
  brandId: string
  category: Category
  brand: Brand
  frames?: Frame[]
  lenses?: Lens[]
  images?: ProductImage[]
  reviews?: Review[]
}

export interface Frame {
  id: string
  productId: string
  shape: FrameShape
  material: FrameMaterial
  color: string
  colorCode?: string
  gender?: Gender
  dimensions?: string
  weight?: number
  product: Product
}

export interface Lens {
  id: string
  productId: string
  type: LensType
  material: LensMaterial
  color?: string
  colorCode?: string
  prescriptionMin?: number
  prescriptionMax?: number
  uvProtection: boolean
  antiReflective: boolean
  photochromic: boolean
  polarization: boolean
  product: Product
}

export interface ProductImage {
  id: string
  productId: string
  url: string
  alt?: string
  position: number
  createdAt: Date
}

export interface Review {
  id: string
  productId: string
  userId: string
  rating: number
  title?: string
  content?: string
  verified: boolean
  createdAt: Date
  updatedAt: Date
}

export interface CartItem {
  id: string
  userId: string
  productId: string
  quantity: number
  createdAt: Date
  updatedAt: Date
}

export interface Order {
  id: string
  userId: string
  addressId: string
  status: OrderStatus
  subtotal: number
  tax: number
  shippingCost: number
  total: number
  paymentIntentId?: string
  trackingNumber?: string
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  quantity: number
  unitPrice: number
  createdAt: Date
}

export interface Promotion {
  id: string
  code: string
  description?: string
  discountType: DiscountType
  discountValue: number
  minPurchase?: number
  maxUses?: number
  usedCount: number
  startsAt?: Date
  expiresAt?: Date
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Prescription {
  id: string
  userId: string
  type: PrescriptionType
  pupillaryDistance?: number
  notes?: string
  createdAt: Date
  updatedAt: Date
  eyePrescriptions: EyePrescription[]
}

export interface EyePrescription {
  id: string
  sphere: number
  cylinder?: number
  axis?: number
  addition?: number
  pupillaryDistance?: number
  side: EyeSide
  prescriptionId: string
  prescription: Prescription
}
