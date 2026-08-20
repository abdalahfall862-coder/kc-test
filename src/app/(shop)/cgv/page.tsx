import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Conditions Generales de Vente',
  description: 'Conditions generales de vente de Fall et Frere.',
}

export default function CGVPage() {
  return (
    <>
      <section className="relative bg-charcoal py-14 lg:py-16 overflow-hidden">
        <div className="relative z-10 container mx-auto px-5 lg:px-8">
          <p className="text-gold text-[11px] font-semibold tracking-[0.4em] uppercase mb-2">Informations</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight">CGV</h1>
        </div>
      </section>

      <div className="container mx-auto px-5 lg:px-8 py-12 lg:py-16 max-w-3xl">
        <div className="space-y-10 text-sm text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-lg font-light tracking-tight text-foreground mb-3">Article 1 - Objet</h2>
            <p>
              Les presentes conditions generales de vente regissent les relations entre
              Fall et Frere SAS et ses clients dans le cadre de la vente de produits
              en ligne sur le site fall-et-frere.com.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-light tracking-tight text-foreground mb-3">Article 2 - Prix</h2>
            <p>
              Tous les prix sont indiques en euros (EUR) et incluent la TVA applicable.
              Fall et Frere se reserve le droit de modifier ses prix a tout moment,
              etant entendu que le prix applicable est celui en vigueur au moment de
              la validation de la commande.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-light tracking-tight text-foreground mb-3">Article 3 - Paiement</h2>
            <p>
              Le paiement est exigible a la commande. Les moyens de paiement acceptes
              sont : carte bancaire (Visa, Mastercard, American Express), PayPal et
              virement bancaire. Le paiement est securise par Stripe.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-light tracking-tight text-foreground mb-3">Article 4 - Livraison</h2>
            <p>
              La livraison est effectuee a l&apos;adresse indiquee par le client lors de
              la commande. Les delais de livraison sont donnes a titre indicatif.
              Pour plus de details, consultez notre page{' '}
              <Link href="/aide/livraison" className="text-gold hover:text-gold-dark transition-colors">livraison</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-light tracking-tight text-foreground mb-3">Article 5 - Droit de retractation</h2>
            <p>
              Conformement a la legislation en vigueur, le client dispose d&apos;un delai de
              30 jours pour exercer son droit de retractation sans avoir a justifier
              de motif. Pour plus de details, consultez notre page{' '}
              <Link href="/aide/retours" className="text-gold hover:text-gold-dark transition-colors">retours</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-light tracking-tight text-foreground mb-3">Article 6 - Garantie</h2>
            <p>
              Tous les produits vendus sur notre site beneficient de la garantie legale
              de conformite (2 ans) et de la garantie des vices caches (2 ans).
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
