import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Livraison',
  description: 'Informations sur la livraison de vos commandes Fall et Frere.',
}

export default function LivraisonPage() {
  return (
    <>
      <section className="relative bg-charcoal py-14 lg:py-16 overflow-hidden">
        <div className="relative z-10 container mx-auto px-5 lg:px-8">
          <p className="text-gold text-[11px] font-semibold tracking-[0.4em] uppercase mb-2">Aide</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight">Livraison</h1>
        </div>
      </section>

      <div className="container mx-auto px-5 lg:px-8 py-12 lg:py-16 max-w-3xl">
        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-light tracking-tight mb-4">Livraison Standard</h2>
            <div className="text-muted-foreground leading-relaxed space-y-2 text-sm">
              <p>Delai : 3 a 5 jours ouvres</p>
              <p>Prix : Gratuit pour les commandes superieures a 50 EUR, sinon 4,90 EUR</p>
              <p>Suivi : Un numero de suivi vous est envoye par email des l&apos;expedition</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-light tracking-tight mb-4">Livraison Express</h2>
            <div className="text-muted-foreground leading-relaxed space-y-2 text-sm">
              <p>Delai : 24 a 48h ouvres</p>
              <p>Prix : 9,90 EUR</p>
              <p>Commandes passees avant 14h sont expeditionnees le jour meme</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-light tracking-tight mb-4">Points Relais</h2>
            <div className="text-muted-foreground leading-relaxed space-y-2 text-sm">
              <p>Delai : 4 a 6 jours ouvres</p>
              <p>Prix : Gratuit pour les commandes superieures a 50 EUR</p>
              <p>Choisissez parmi nos 10 000 points relais partenaires</p>
            </div>
          </section>

          <div className="pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Toutes nos commandes sont soigneusement emballees dans un etui premium.
              En cas de probleme, contactez-nous a <span className="text-gold">contact@fall-et-frere.com</span>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
