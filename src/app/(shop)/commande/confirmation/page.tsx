import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>
}) {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="max-w-md mx-auto">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h1 className="text-2xl font-bold mb-4">Commande confirmée !</h1>
        <p className="text-muted-foreground mb-8">
          Merci pour votre commande. Vous recevrez un email de confirmation avec les détails de votre achat.
        </p>
        <div className="flex flex-col gap-4">
          <Link href="/compte/ordres">
            <Button className="w-full">Voir mes commandes</Button>
          </Link>
          <Link href="/boutique">
            <Button variant="outline" className="w-full">Continuer vos achats</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
