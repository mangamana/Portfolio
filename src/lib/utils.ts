type ClassValue = string | number | null | false | undefined | ClassValue[]

/** Concatène des classes conditionnelles sans dépendance externe. */
export function cn(...values: ClassValue[]): string {
  const out: string[] = []

  for (const value of values) {
    if (!value) continue
    if (Array.isArray(value)) {
      const nested = cn(...value)
      if (nested) out.push(nested)
    } else {
      out.push(String(value))
    }
  }

  return out.join(' ')
}

/** Défilement vers une section en tenant compte de la navbar flottante. */
export function scrollToSection(id: string): void {
  const target = document.getElementById(id)
  if (!target) return

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const offset = window.innerWidth < 768 ? 96 : 120
  const top = target.getBoundingClientRect().top + window.scrollY - offset

  window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  history.replaceState(null, '', `#${id}`)
}
