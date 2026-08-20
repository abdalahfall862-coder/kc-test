import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-charcoal text-white/70">
      <div className="container mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <div className="mb-6">
              <span className="text-xl font-light tracking-[0.3em] uppercase text-white">
                Fall <span className="text-gold">&amp;</span> Frere
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/50 max-w-xs">
              Maison d&apos;optique de luxe depuis 1987. L&apos;excellence artisanale au service de votre vision.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-6">Collection</h4>
            <ul className="space-y-3">
              {[
                { href: '/boutique', label: 'Tous les produits' },
                { href: '/boutique?category=lunettes-de-vue', label: 'Lunettes de vue' },
                { href: '/boutique?category=lunettes-de-soleil', label: 'Lunettes de soleil' },
                { href: '/boutique?category=accessoires', label: 'Accessoires' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-gold transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-6">Service</h4>
            <ul className="space-y-3">
              {[
                { href: '/aide/faq', label: 'FAQ' },
                { href: '/aide/livraison', label: 'Livraison' },
                { href: '/aide/retours', label: 'Retours & Échanges' },
                { href: '/aide/contact', label: 'Contact' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-gold transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-6">Maison</h4>
            <ul className="space-y-3">
              {[
                { href: '/a-propos', label: 'Notre histoire' },
                { href: '/mentions-legales', label: 'Mentions légales' },
                { href: '/confidentialite', label: 'Confidentialité' },
                { href: '/cgv', label: 'CGV' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-gold transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30 tracking-wide">
            &copy; {new Date().getFullYear()} Fall et Frere. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6">
            {['Instagram', 'Pinterest', 'Facebook'].map(social => (
              <a key={social} href="#" className="text-xs text-white/30 hover:text-gold tracking-wide transition-colors duration-300">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
