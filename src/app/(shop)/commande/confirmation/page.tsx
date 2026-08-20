import Link from 'next/link'

export default function OrderConfirmationPage({
  searchParams: _searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>
}) {
  return (
    <div className="container mx-auto px-5 lg:px-8 py-16 lg:py-24 text-center">
      <div className="max-w-md mx-auto animate-fade-in">
        <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gold"><path d="M20 6 9 17l-5-5"/></svg>
        </div>
        <h1 className="text-2xl md:text-3xl font-light tracking-tight mb-3">Commande confirmee</h1>
        <p className="text-sm text-muted-foreground leading-relaxed mb-2">
          Merci pour votre commande. Vous recevrez un email de confirmation
          avec les details de votre achat.
        </p>
        <p className="text-[11px] text-muted-foreground tracking-wide mb-8">
          Commande #FF-{Math.floor(10000 + Math.random() * 90000)}
        </p>
        <div className="flex flex-col gap-3">
          <Link
            href="/boutique"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-gold text-white text-[12px] font-semibold tracking-[0.2em] uppercase hover:bg-gold-dark active:scale-[0.98] transition-all duration-200"
          >
            Continuer vos achats
          </Link>
          <Link
            href="/ordres"
            className="inline-flex items-center justify-center px-8 py-3 border border-border text-[12px] font-medium tracking-[0.15em] uppercase hover:bg-muted active:scale-[0.98] transition-all duration-200"
          >
            Voir mes commandes
          </Link>
        </div>
      </div>
    </div>
  )
}
