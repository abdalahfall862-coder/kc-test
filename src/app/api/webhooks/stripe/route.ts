import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { constructEvent } from '@/lib/stripe'
import Stripe from 'stripe'

export async function POST(request: Request) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')!

  try {
    const event = await constructEvent(Buffer.from(body), signature)

    switch (event.type) {
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent
        await db.order.updateMany({
          where: { paymentIntentId: paymentIntent.id },
          data: { status: 'CONFIRMED' },
        })
        break
      }
      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent
        await db.order.updateMany({
          where: { paymentIntentId: paymentIntent.id },
          data: { status: 'CANCELLED' },
        })
        break
      }
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 400 })
  }
}
