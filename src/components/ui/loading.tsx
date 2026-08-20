'use client'

export function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-border border-t-gold animate-spin rounded-full" />
        <p className="text-xs text-muted-foreground tracking-[0.2em] uppercase">Chargement...</p>
      </div>
    </div>
  )
}

export function LoadingPage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-border border-t-gold animate-spin rounded-full" />
        <p className="text-xs text-muted-foreground tracking-[0.2em] uppercase">Chargement de la page...</p>
      </div>
    </div>
  )
}

export function LoadingSkeleton({ className }: { className?: string }) {
  return (
    <div className={`animate-pulse rounded-sm bg-muted ${className}`} />
  )
}
