import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mentions Legales',
  description: 'Mentions legales du site Fall et Frere.',
}

export default function MentionsLegalesPage() {
  return (
    <>
      <section className="relative bg-charcoal py-14 lg:py-16 overflow-hidden">
        <div className="relative z-10 container mx-auto px-5 lg:px-8">
          <p className="text-gold text-[11px] font-semibold tracking-[0.4em] uppercase mb-2">Informations</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight">Mentions Legales</h1>
        </div>
      </section>

      <div className="container mx-auto px-5 lg:px-8 py-12 lg:py-16 max-w-3xl">
        <div className="space-y-10 text-sm text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-lg font-light tracking-tight text-foreground mb-3">Editeur du site</h2>
            <p>Fall et Frere SAS<br/>12 Rue de la Paix, 75002 Paris<br/>SIRET : 123 456 789 00012<br/>Capital social : 100 000 EUR<br/>Directeur de la publication : M. Fall</p>
          </section>

          <section>
            <h2 className="text-lg font-light tracking-tight text-foreground mb-3">Hebergeur</h2>
            <p>Vercel Inc.<br/>340 S Lemon Ave #4133<br/>Walnut, CA 91789, Etats-Unis</p>
          </section>

          <section>
            <h2 className="text-lg font-light tracking-tight text-foreground mb-3">Propriete intellectuelle</h2>
            <p>
              L&apos;ensemble du contenu de ce site (textes, images, graphismes, logo, icones, logiciels)
              est la propriete exclusive de Fall et Frere SAS ou de ses partenaires et est protege
              par les lois frangaises et internationales relatives a la propriete intellectuelle.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-light tracking-tight text-foreground mb-3">Donnees personnelles</h2>
            <p>
              Conformement au RGPD et a la loi Informatique et Libertes, vous disposez d&apos;un droit
              d&apos;acces, de rectification et de suppression de vos donnees personnelles.
              Exercez ce droits en contactant : <span className="text-gold">contact@fall-et-frere.com</span>
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
