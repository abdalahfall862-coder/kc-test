import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de Confidentialite',
  description: 'Politique de confidentialite et protection des donnees personnelles chez Fall et Frere.',
}

export default function ConfidentialitePage() {
  return (
    <>
      <section className="relative bg-charcoal py-14 lg:py-16 overflow-hidden">
        <div className="relative z-10 container mx-auto px-5 lg:px-8">
          <p className="text-gold text-[11px] font-semibold tracking-[0.4em] uppercase mb-2">Informations</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight">Confidentialite</h1>
        </div>
      </section>

      <div className="container mx-auto px-5 lg:px-8 py-12 lg:py-16 max-w-3xl">
        <div className="space-y-10 text-sm text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-lg font-light tracking-tight text-foreground mb-3">Collecte des donnees</h2>
            <p>
              Nous collectons les donnees necessaires au traitement de vos commandes : nom, prenom,
              adresse email, adresse postale, numero de telephone et donnees de paiement. Ces
              donnees sont indispensables a l&apos;execution du contrat de vente.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-light tracking-tight text-foreground mb-3">Utilisation des donnees</h2>
            <p>Vos donnees sont utilisees pour :</p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>Le traitement et l&apos;expedition de vos commandes</li>
              <li>La gestion de votre compte client</li>
              <li>L&apos;envoi de communications commerciales (avec votre consentement)</li>
              <li>L&apos;amelioration de nos services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-light tracking-tight text-foreground mb-3">Conservation</h2>
            <p>
              Vos donnees de commande sont conservees pendant 5 ans conformement a la reglementation
              comptable. Vos donnees de compte sont conservees tant que votre compte est actif,
              puis supprimees apres 3 ans d&apos;inactivite.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-light tracking-tight text-foreground mb-3">Vos droits</h2>
            <p>
              Conformement au RGPD, vous disposez d&apos;un droit d&apos;acces, de rectification,
              de suppression et de portabilite de vos donnees. Vous pouvez egalement vous opposer
              au traitement pour motifs legitimes. Pour exercer vos droits :{' '}
              <span className="text-gold">contact@fall-et-frere.com</span>
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
