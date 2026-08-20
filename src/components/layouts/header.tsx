'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils/cn'

export function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 30)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  // ESC to close mobile menu
  useEffect(() => {
    if (!isMenuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isMenuOpen])

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  const closeMenu = () => setIsMenuOpen(false)

  const navLinks = [
    { href: '/boutique', label: 'Collection' },
    { href: '/boutique?category=lunettes-de-vue', label: 'Vue' },
    { href: '/boutique?category=lunettes-de-soleil', label: 'Soleil' },
    { href: '/a-propos', label: 'Maison' },
  ]

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out',
          scrolled
            ? 'bg-background/95 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.06)]'
            : isMenuOpen
              ? 'bg-background/95 backdrop-blur-xl'
              : 'bg-background/0'
        )}
      >
        <div className="container mx-auto flex h-14 sm:h-16 lg:h-20 items-center justify-between px-4 sm:px-5 lg:px-8">
          <Link href="/" className="group flex items-center gap-1 relative z-10 shrink-0">
            <span className="text-lg sm:text-xl lg:text-2xl font-light tracking-[0.2em] sm:tracking-[0.25em] uppercase transition-colors duration-300 group-hover:text-gold">
              Fall
            </span>
            <span className="mx-1 sm:mx-1.5 text-gold text-[10px] sm:text-xs lg:text-sm font-light">&amp;</span>
            <span className="text-lg sm:text-xl lg:text-2xl font-light tracking-[0.2em] sm:tracking-[0.25em] uppercase transition-colors duration-300 group-hover:text-gold">
              Frere
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => {
              const active = link.href === '/boutique'
                ? pathname === '/boutique' || pathname.startsWith('/boutique')
                : pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative text-[13px] font-medium tracking-[0.15em] uppercase transition-colors duration-200 py-2 group/link',
                    active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {link.label}
                  <span className={cn(
                    'absolute bottom-0 left-0 h-px bg-gold transition-all duration-300 ease-out',
                    active ? 'w-full' : 'w-0 group-hover/link:w-full'
                  )} />
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1 relative z-10">
            <Link href="/connexion" className="relative p-1.5 sm:p-2 rounded-full hover:bg-muted/80 transition-all duration-200 group">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="sm:w-5 sm:h-5 transition-colors duration-200 group-hover:stroke-gold"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </Link>
            <Link href="/panier" className="relative p-1.5 sm:p-2 rounded-full hover:bg-muted/80 transition-all duration-200 group">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="sm:w-5 sm:h-5 transition-colors duration-200 group-hover:stroke-gold"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span className="absolute top-0 sm:top-0.5 right-0 sm:right-0.5 flex h-3.5 w-3.5 sm:h-4 sm:w-4 items-center justify-center rounded-full bg-gold text-[7px] sm:text-[8px] font-bold text-white">0</span>
            </Link>
            <button
              className="lg:hidden p-1.5 sm:p-2 rounded-full hover:bg-muted/80 transition-all duration-200"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Ouvrir le menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="17" y2="17"/></svg>
            </button>
          </div>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm transition-all duration-300 ease-out lg:hidden',
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={closeMenu}
      />

      {/* Mobile menu */}
      <div
        className={cn(
          'fixed top-0 right-0 z-[70] h-full w-[280px] sm:w-[300px] max-w-[85vw] bg-background shadow-2xl transition-transform duration-400 ease-out lg:hidden',
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navigation"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 sm:p-5 border-b border-border">
            <span className="text-base sm:text-lg font-light tracking-[0.2em] uppercase">
              Fall <span className="text-gold">&amp;</span> Frere
            </span>
            <button
              onClick={closeMenu}
              className="p-2 rounded-full hover:bg-muted transition-all duration-200"
              aria-label="Fermer le menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>

          <nav className="flex-1 flex flex-col p-4 sm:p-5 gap-0.5">
            {navLinks.map((link, i) => {
              const active = link.href === '/boutique'
                ? pathname === '/boutique' || pathname.startsWith('/boutique')
                : pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={cn(
                    'py-3 px-4 text-sm font-medium tracking-[0.12em] uppercase rounded-lg transition-all duration-200',
                    active
                      ? 'text-gold bg-gold/5'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/60',
                    isMenuOpen && 'animate-slide-in-left'
                  )}
                  style={{ animationDelay: `${80 + i * 50}ms` }}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          <div className="p-4 sm:p-5 border-t border-border">
            <Link
              href="/connexion"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-primary-foreground rounded-lg text-sm font-medium tracking-wider uppercase hover:bg-charcoal transition-all duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              Mon Compte
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
