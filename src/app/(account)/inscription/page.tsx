import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function RegisterPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">Créer un compte</h1>
          <p className="text-muted-foreground">
            Rejoignez Lunetterie pour profiter d'offres exclusives.
          </p>
        </div>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium mb-1">
                Prénom
              </label>
              <input
                type="text"
                id="firstName"
                className="w-full px-3 py-2 border border-border rounded-md bg-background"
                required
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium mb-1">
                Nom
              </label>
              <input
                type="text"
                id="lastName"
                className="w-full px-3 py-2 border border-border rounded-md bg-background"
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-3 py-2 border border-border rounded-md bg-background"
              placeholder="vous@exemple.com"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1">
              Mot de passe
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-3 py-2 border border-border rounded-md bg-background"
              placeholder="••••••••"
              required
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium mb-1">
              Confirmer le mot de passe
            </label>
            <input
              type="password"
              id="confirmPassword"
              className="w-full px-3 py-2 border border-border rounded-md bg-background"
              required
            />
          </div>
          <div className="flex items-start gap-2">
            <input type="checkbox" id="terms" className="mt-1 rounded border-border" required />
            <label htmlFor="terms" className="text-sm text-muted-foreground">
              J'accepte les{' '}
              <Link href="/cgv" className="text-primary hover:underline">
                conditions générales de vente
              </Link>
            </label>
          </div>
          <Button type="submit" className="w-full" size="lg">
            Créer mon compte
          </Button>
        </form>
        <div className="mt-6 text-center text-sm">
          <p className="text-muted-foreground">
            Déjà un compte ?{' '}
            <Link href="/compte/connexion" className="text-primary hover:underline font-medium">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
