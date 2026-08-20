import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Retours & Echanges',
  description: 'Politique de retours et echanges chez Fall et Frere.',
}

export default function RetoursPage() {
  return (
    <>
      <section className="relative bg-charcoal py-14 lg:py-16 overflow-hidden">
        <div className="relative z-10 container mx-auto px-5 lg:px-8">
          <p className="text-gold text-[11px] font-semibold tracking-[0.4em] uppercase mb-2">Aide</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight">Retours & Echanges</h1>
        </div>
      </section>

      <div className="container mx-auto px-5 lg:px-8 py-12 lg:py-16 max-w-3xl">
        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-light tracking-tight mb-4">Notre politique</h2>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Vous disposez de 30 jours a compter de la reception de votre commande pour nous
              retourner un article qui ne vous convient pas. Le retour est entierement gratuit
              sur l&apos;ensemble du territoire francais.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-light tracking-tight mb-4">Comment retourner ?</h2>
            <div className="text-muted-foreground leading-relaxed space-y-3 text-sm">
              <div className="flex gap-3">
                <span className="text-gold font-semibold">1.</span>
                <p>Connectez-vous a votre compte et selectionnez la commande concernee</p>
              </div>
              <div className="flex gap-3">
                <span className="text-gold font-semibold">2.</span>
                <p>Selectionnez les articles a retourner et validez votre demande</p>
              </div>
              <div className="flex gap-3">
                <span className="text-gold font-semibold">3.</span>
                <p>Imprimez l&apos etiquette de retour et emballez soigneusement vos articles</p>
              </div>
              <div className="flex gap-3">
                <span className="text-gold font-semibold">4.</span>
                <p>Deposez le colis en point relais ou a la poste</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-light tracking-tight mb-4">Delais de remboursement</h2>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Le remboursement est effectue sous 5 a 7 jours ouvres apres reception et
              verification du retour. Il est effectue via le meme moyen de paiement
              que celui utilise lors de la commande.
            </p>
          </section>

          <div className="pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Pour toute question, contactez notre service client :{' '}
              <span className="text-gold">contact@fall-et-frere.com</span>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
