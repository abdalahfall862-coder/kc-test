import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Lunetterie</h3>
            <p className="text-sm text-muted-foreground">
              Votre opticien en ligne de confiance. Des lunettes de qualité pour tous les styles.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Boutique</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/boutique" className="text-muted-foreground hover:text-foreground transition-colors">Tous les produits</Link></li>
              <li><Link href="/boutique?category=lunettes-de-vue" className="text-muted-foreground hover:text-foreground transition-colors">Lunettes de vue</Link></li>
              <li><Link href="/boutique?category=lunettes-de-soleil" className="text-muted-foreground hover:text-foreground transition-colors">Lunettes de soleil</Link></li>
              <li><Link href="/boutique?category=accessoires" className="text-muted-foreground hover:text-foreground transition-colors">Accessoires</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Aide</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/aide/faq" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</Link></li>
              <li><Link href="/aide/livraison" className="text-muted-foreground hover:text-foreground transition-colors">Livraison</Link></li>
              <li><Link href="/aide/retours" className="text-muted-foreground hover:text-foreground transition-colors">Retours</Link></li>
              <li><Link href="/aide/contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Légal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/mentions-legales" className="text-muted-foreground hover:text-foreground transition-colors">Mentions légales</Link></li>
              <li><Link href="/confidentialite" className="text-muted-foreground hover:text-foreground transition-colors">Confidentialité</Link></li>
              <li><Link href="/cgv" className="text-muted-foreground hover:text-foreground transition-colors">CGV</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Lunetterie. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
