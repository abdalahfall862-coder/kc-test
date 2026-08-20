'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const checkoutSteps = ['Livraison', 'Paiement', 'Confirmation']

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'France',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  })

  const subtotal = 145.00
  const shipping = 4.99
  const total = subtotal + shipping

  const inputClass = 'w-full px-3.5 py-2.5 border border-border bg-background text-sm focus:outline-none focus:border-gold transition-colors rounded-none'

  return (
    <>
      <section className="relative bg-charcoal py-14 lg:py-16 overflow-hidden">
        <div className="relative z-10 container mx-auto px-5 lg:px-8">
          <p className="text-gold text-[11px] font-semibold tracking-[0.4em] uppercase mb-2">Checkout</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight">Finaliser la commande</h1>
        </div>
      </section>

      <div className="container mx-auto px-5 lg:px-8 py-8 lg:py-12">
        {/* Step indicators */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-10 lg:mb-12">
          {checkoutSteps.map((step, index) => (
            <div key={step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-medium transition-all duration-300 ${
                index < currentStep
                  ? 'bg-gold text-white'
                  : index === currentStep
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
              }`}>
                {index < currentStep ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                ) : index + 1}
              </div>
              <span className={`ml-2 text-[12px] tracking-wide hidden sm:inline ${index <= currentStep ? 'text-foreground' : 'text-muted-foreground'}`}>
                {step}
              </span>
              {index < checkoutSteps.length - 1 && (
                <div className={`w-8 sm:w-16 h-px mx-3 transition-colors duration-300 ${index < currentStep ? 'bg-gold' : 'bg-border'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          <div className="lg:col-span-2">
            {currentStep === 0 && (
              <div className="space-y-5 animate-fade-in">
                <h2 className="text-lg font-light tracking-tight mb-4">Informations de livraison</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-medium tracking-[0.15em] uppercase mb-1.5">Prenom</label>
                    <input value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium tracking-[0.15em] uppercase mb-1.5">Nom</label>
                    <input value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} className={inputClass} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[11px] font-medium tracking-[0.15em] uppercase mb-1.5">Email</label>
                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClass} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[11px] font-medium tracking-[0.15em] uppercase mb-1.5">Adresse</label>
                    <input value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium tracking-[0.15em] uppercase mb-1.5">Ville</label>
                    <input value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium tracking-[0.15em] uppercase mb-1.5">Code postal</label>
                    <input value={formData.postalCode} onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })} className={inputClass} />
                  </div>
                </div>
                <button
                  onClick={() => setCurrentStep(1)}
                  className="w-full py-3.5 bg-gold text-white text-[12px] font-semibold tracking-[0.2em] uppercase hover:bg-gold-dark active:scale-[0.98] transition-all duration-200"
                >
                  Continuer vers le paiement
                </button>
              </div>
            )}
            {currentStep === 1 && (
              <div className="space-y-5 animate-fade-in">
                <h2 className="text-lg font-light tracking-tight mb-4">Informations de paiement</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-medium tracking-[0.15em] uppercase mb-1.5">Numero de carte</label>
                    <input value={formData.cardNumber} onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })} placeholder="1234 5678 9012 3456" className={inputClass} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-medium tracking-[0.15em] uppercase mb-1.5">Expiration</label>
                      <input value={formData.expiryDate} onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })} placeholder="MM/AA" className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium tracking-[0.15em] uppercase mb-1.5">CVV</label>
                      <input value={formData.cvv} onChange={(e) => setFormData({ ...formData, cvv: e.target.value })} placeholder="123" className={inputClass} />
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setCurrentStep(0)}
                    className="flex-1 py-3 border border-border text-[12px] font-medium tracking-[0.15em] uppercase hover:bg-muted active:scale-[0.98] transition-all duration-200"
                  >
                    Retour
                  </button>
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="flex-1 py-3.5 bg-gold text-white text-[12px] font-semibold tracking-[0.2em] uppercase hover:bg-gold-dark active:scale-[0.98] transition-all duration-200"
                  >
                    Payer {total.toFixed(2)} €
                  </button>
                </div>
              </div>
            )}
            {currentStep === 2 && (
              <div className="text-center py-8 animate-fade-in">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gold"><path d="M20 6 9 17l-5-5"/></svg>
                </div>
                <h2 className="text-xl font-light tracking-tight mb-2">Paiement accepte</h2>
                <p className="text-sm text-muted-foreground mb-6">Votre commande a ete confirmee.</p>
                <Link
                  href="/commande/confirmation"
                  className="inline-flex items-center justify-center px-8 py-3 bg-gold text-white text-[12px] font-semibold tracking-[0.2em] uppercase hover:bg-gold-dark active:scale-[0.98] transition-all duration-200"
                >
                  Voir la confirmation
                </Link>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="border border-border p-6 sticky top-24 space-y-5">
              <h3 className="text-sm font-semibold tracking-[0.12em] uppercase">Resume</h3>
              <div className="flex gap-3">
                <div className="relative w-16 h-16 shrink-0 bg-muted overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=100&h=100&fit=crop"
                    alt="Lunettes Classique"
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-muted-foreground tracking-[0.15em] uppercase">Ray-Ban</p>
                  <p className="text-sm font-medium truncate">Lunettes Classique</p>
                  <p className="text-xs text-muted-foreground">Qty: 1</p>
                </div>
                <p className="text-sm font-semibold tabular-nums shrink-0">145,00 €</p>
              </div>
              <div className="border-t border-border pt-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sous-total</span>
                  <span className="tabular-nums">{subtotal.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Livraison</span>
                  <span className="tabular-nums">{shipping.toFixed(2)} €</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="tabular-nums">{total.toFixed(2)} €</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
