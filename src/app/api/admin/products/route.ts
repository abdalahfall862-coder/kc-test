import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireAdmin } from '@/lib/admin'

export async function GET(request: Request) {
  const admin = await requireAdmin()
  if ('error' in admin) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''

    const products = await db.product.findMany({
      where: search ? {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { sku: { contains: search, mode: 'insensitive' } },
        ],
      } : undefined,
      include: {
        category: true,
        brand: true,
        images: { take: 1, orderBy: { position: 'asc' } },
        frames: true,
        _count: { select: { reviews: true, orderItems: true } },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error('Error fetching admin products:', error)
    return NextResponse.json({ error: 'Erreur lors du chargement des produits' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  const admin = await requireAdmin()
  if ('error' in admin) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  try {
    const body = await request.json()
    const { name, description, price, compareAtPrice, sku, stock, categoryId, brandId, shape, material, color, colorCode, gender, isFeatured } = body

    if (!name || !price || !sku || !categoryId || !brandId) {
      return NextResponse.json({ error: 'Champs requis manquants' }, { status: 400 })
    }

    const slug = name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

    const product = await db.product.create({
      data: {
        name,
        slug: `${slug}-${Date.now()}`,
        description,
        price: parseFloat(price),
        compareAtPrice: compareAtPrice ? parseFloat(compareAtPrice) : null,
        sku,
        stock: parseInt(stock) || 0,
        isActive: true,
        isFeatured: isFeatured || false,
        categoryId,
        brandId,
        ...(shape && material && color ? {
          frames: {
            create: {
              shape: shape as any,
              material: material as any,
              color,
              colorCode: colorCode || null,
              gender: gender || null,
            },
          },
        } : {}),
      },
      include: {
        category: true,
        brand: true,
        frames: true,
      },
    })

    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json({ error: 'Erreur lors de la creation du produit' }, { status: 500 })
  }
}
