'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ContactPage() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <section className="relative bg-charcoal py-14 lg:py-16 overflow-hidden">
        <div className="relative z-10 container mx-auto px-5 lg:px-8">
          <p className="text-gold text-[11px] font-semibold tracking-[0.4em] uppercase mb-2">Aide</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight">Nous Contacter</h1>
        </div>
      </section>

      <div className="container mx-auto px-5 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-4xl">
          <div>
            <h2 className="text-xl font-light tracking-tight mb-6">Envoyez-nous un message</h2>
            {sent ? (
              <div className="bg-muted/50 border border-border p-8 text-center animate-fade-in">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gold"><path d="M20 6 9 17l-5-5"/></svg>
                </div>
                <h3 className="text-lg font-medium mb-2">Message envoye</h3>
                <p className="text-sm text-muted-foreground mb-4">Nous vous repondrons sous 24 a 48h.</p>
                <Link href="/boutique" className="text-sm text-gold hover:text-gold-dark transition-colors tracking-wide">
                  Retour a la boutique
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="prenom" className="block text-[12px] font-medium tracking-wide uppercase mb-1.5">Prenom</label>
                    <input type="text" id="prenom" required className="w-full px-3.5 py-2.5 border border-border bg-background text-sm rounded-none focus:outline-none focus:border-gold transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="nom" className="block text-[12px] font-medium tracking-wide uppercase mb-1.5">Nom</label>
                    <input type="text" id="nom" required className="w-full px-3.5 py-2.5 border border-border bg-background text-sm rounded-none focus:outline-none focus:border-gold transition-colors" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-[12px] font-medium tracking-wide uppercase mb-1.5">Email</label>
                  <input type="email" id="email" required className="w-full px-3.5 py-2.5 border border-border bg-background text-sm rounded-none focus:outline-none focus:border-gold transition-colors" />
                </div>
                <div>
                  <label htmlFor="sujet" className="block text-[12px] font-medium tracking-wide uppercase mb-1.5">Sujet</label>
                  <select id="sujet" className="w-full px-3.5 py-2.5 border border-border bg-background text-sm rounded-none focus:outline-none focus:border-gold transition-colors">
                    <option>Question sur un produit</option>
                    <option>Suivi de commande</option>
                    <option>Retour & echange</option>
                    <option>Autre</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-[12px] font-medium tracking-wide uppercase mb-1.5">Message</label>
                  <textarea id="message" rows={5} required className="w-full px-3.5 py-2.5 border border-border bg-background text-sm rounded-none focus:outline-none focus:border-gold transition-colors resize-none" />
                </div>
                <button type="submit" className="px-8 py-3 bg-gold text-white text-[12px] font-semibold tracking-[0.2em] uppercase hover:bg-gold-dark active:scale-[0.98] transition-all duration-200">
                  Envoyer
                </button>
              </form>
            )}
          </div>

          <div className="space-y-8">
            <h2 className="text-xl font-light tracking-tight">Nos Coordonnees</h2>
            <div className="space-y-6 text-sm">
              <div>
                <p className="font-medium tracking-wide uppercase text-[11px] mb-1.5">Adresse</p>
                <p className="text-muted-foreground leading-relaxed">12 Rue de la Paix<br />75002 Paris, France</p>
              </div>
              <div>
                <p className="font-medium tracking-wide uppercase text-[11px] mb-1.5">Telephone</p>
                <p className="text-muted-foreground">+33 1 42 00 00 00</p>
              </div>
              <div>
                <p className="font-medium tracking-wide uppercase text-[11px] mb-1.5">Email</p>
                <p className="text-gold">contact@fall-et-frere.com</p>
              </div>
              <div>
                <p className="font-medium tracking-wide uppercase text-[11px] mb-1.5">Horaires</p>
                <p className="text-muted-foreground leading-relaxed">Lundi - Samedi : 10h - 19h<br />Dimanche : Ferme</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
