'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-xl font-bold">
            Lunetterie
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/boutique" className="text-sm font-medium hover:text-primary transition-colors">
              Boutique
            </Link>
            <Link href="/boutique?category=lunettes-de-vue" className="text-sm font-medium hover:text-primary transition-colors">
              Lunettes de vue
            </Link>
            <Link href="/boutique?category=lunettes-de-soleil" className="text-sm font-medium hover:text-primary transition-colors">
              Lunettes de soleil
            </Link>
            <Link href="/a-propos" className="text-sm font-medium hover:text-primary transition-colors">
              À propos
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/compte">
            <Button variant="ghost" size="icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </Button>
          </Link>
          <Link href="/panier">
            <Button variant="ghost" size="icon" className="relative">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">0</span>
            </Button>
          </Link>
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-border">
          <nav className="container mx-auto flex flex-col gap-4 px-4 py-4">
            <Link href="/boutique" className="text-sm font-medium">Boutique</Link>
            <Link href="/boutique?category=lunettes-de-vue" className="text-sm font-medium">Lunettes de vue</Link>
            <Link href="/boutique?category=lunettes-de-soleil" className="text-sm font-medium">Lunettes de soleil</Link>
            <Link href="/a-propos" className="text-sm font-medium">À propos</Link>
          </nav>
        </div>
      )}
    </header>
  )
}
