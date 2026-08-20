'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const formData = new FormData(e.currentTarget)

    const result = await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirect: false,
    })

    setLoading(false)

    if (result?.error) {
      setError('Email ou mot de passe incorrect')
    } else {
      router.push('/boutique')
      router.refresh()
    }
  }

  const inputClass = 'w-full px-3.5 py-2.5 border border-border bg-background text-sm focus:outline-none focus:border-gold transition-colors rounded-none'

  return (
    <>
      <section className="relative bg-charcoal py-14 lg:py-16 overflow-hidden">
        <div className="relative z-10 container mx-auto px-5 lg:px-8">
          <p className="text-gold text-[11px] font-semibold tracking-[0.4em] uppercase mb-2">Compte</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight">Connexion</h1>
        </div>
      </section>

      <div className="container mx-auto px-5 lg:px-8 py-12 lg:py-16">
        <div className="max-w-md mx-auto animate-fade-in">
          <p className="text-sm text-muted-foreground text-center mb-8">
            Bienvenue ! Connectez-vous a votre compte.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <p className="text-sm text-destructive bg-destructive/5 border border-destructive/20 p-3">{error}</p>
            )}
            <div>
              <label htmlFor="email" className="block text-[11px] font-medium tracking-[0.15em] uppercase mb-1.5">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className={inputClass}
                placeholder="vous@exemple.com"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-[11px] font-medium tracking-[0.15em] uppercase mb-1.5">Mot de passe</label>
              <input
                type="password"
                id="password"
                name="password"
                className={inputClass}
                placeholder="••••••••"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gold text-white text-[12px] font-semibold tracking-[0.2em] uppercase hover:bg-gold-dark active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none"
            >
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <p className="text-muted-foreground">
              Pas encore de compte ?{' '}
              <Link href="/inscription" className="text-gold hover:text-gold-dark font-medium transition-colors">
                S&apos;inscrire
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
