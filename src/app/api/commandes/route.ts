import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { auth } from '@/lib/auth/options'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-02-24.acacia',
})

export async function POST(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { addressId, items } = body

    const address = await db.address.findUnique({
      where: { id: addressId },
    })

    if (!address || address.userId !== session.user.id) {
      return NextResponse.json({ error: 'Invalid address' }, { status: 400 })
    }

    const productIds = items.map((item: { productId: string; quantity: number }) => item.productId)
    const products = await db.product.findMany({
      where: { id: { in: productIds } },
    })

    const subtotal = items.reduce((sum: number, item: { productId: string; quantity: number }) => {
      const product = products.find(p => p.id === item.productId)!
      return sum + product.price * item.quantity
    }, 0)

    const shippingCost = subtotal > 50 ? 0 : 4.99
    const tax = subtotal * 0.20
    const total = subtotal + shippingCost + tax

    const order = await db.order.create({
      data: {
        userId: session.user.id,
        addressId,
        subtotal,
        tax,
        shippingCost,
        total,
        items: {
          create: items.map((item: { productId: string; quantity: number }) => {
            const product = products.find(p => p.id === item.productId)!
            return {
              productId: item.productId,
              quantity: item.quantity,
              unitPrice: product.price,
            }
          }),
        },
      },
      include: {
        items: true,
        address: true,
      },
    })

    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      success_url: `${process.env.NEXTAUTH_URL}/commande/confirmation?orderId=${order.id}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/panier`,
      line_items: items.map((item: { productId: string; quantity: number }) => {
        const product = products.find(p => p.id === item.productId)!
        return {
          price_data: {
            currency: 'eur',
            product_data: {
              name: product.name,
            },
            unit_amount: Math.round(product.price * 100),
          },
          quantity: item.quantity,
        }
      }),
    })

    await db.order.update({
      where: { id: order.id },
      data: { paymentIntentId: stripeSession.payment_intent as string },
    })

    return NextResponse.json({ url: stripeSession.url })
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}
