import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Questions frequentes sur vos commandes, livraisons et retours chez Fall et Frere.',
}

const faqs = [
  {
    q: 'Comment passer une commande ?',
    a: 'Selectionnez vos articles dans notre boutique, ajoutez-les au panier puis procedez au paiement. Vous recevrez un email de confirmation immediatement.',
  },
  {
    q: 'Quels sont les delais de livraison ?',
    a: 'La livraison standard prend 3 a 5 jours ouvrés. La livraison express est disponible en 24 a 48h pour 9,90 EUR supplementaires.',
  },
  {
    q: 'Puis-je retourner ma commande ?',
    a: 'Oui, vous disposez de 30 jours pour nous retourner vos articles dans leur emballage d\'origine. Le retour est gratuit.',
  },
  {
    q: 'Comment ajuster mes verres ?',
    a: 'Envoyez-nous votre ordonnance par email ou telechargez-la lors de votre commande. Nos opticiens prepareront vos verres sur mesure.',
  },
  {
    q: 'Vos lunettes sont-elles authentiques ?',
    a: 'Absolument. Nous sommes revendeurs officiels de toutes les marques presentes sur notre site. Chaque paire est livree avec son certificat d\'authenticite.',
  },
  {
    q: 'Comment prendre soin de mes lunettes ?',
    a: 'Utilisez toujours le fournet de microfibre fourni. Evitez les produits chimiques. Rangez vos lunettes dans leur etui lorsqu\'elles ne sont pas utilisees.',
  },
]

export default function FAQPage() {
  return (
    <>
      <section className="relative bg-charcoal py-14 lg:py-16 overflow-hidden">
        <div className="relative z-10 container mx-auto px-5 lg:px-8">
          <p className="text-gold text-[11px] font-semibold tracking-[0.4em] uppercase mb-2">Aide</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight">Questions Frequentes</h1>
        </div>
      </section>

      <div className="container mx-auto px-5 lg:px-8 py-12 lg:py-16 max-w-3xl">
        <div className="space-y-0 divide-y divide-border">
          {faqs.map((faq, i) => (
            <details key={i} className="group py-6 animate-fade-in" style={{ animationDelay: `${i * 60}ms` }}>
              <summary className="flex items-center justify-between cursor-pointer text-base font-medium tracking-wide list-none">
                {faq.q}
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 ml-4 text-muted-foreground transition-transform duration-300 group-open:rotate-180"><path d="m6 9 6 6 6-6"/></svg>
              </summary>
              <p className="mt-3 text-muted-foreground leading-relaxed text-sm">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </>
  )
}
