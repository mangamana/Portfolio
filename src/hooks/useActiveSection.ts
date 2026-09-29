import { useEffect, useState } from 'react'

/**
 * Détermine la section visible pour mettre en surbrillance l'onglet actif.
 * Un IntersectionObserver unique observe toutes les sections : aucun listener
 * de scroll, donc aucun re-render superflu.
 */
export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const ratios = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }

        let bestId = ''
        let bestRatio = 0
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        }

        if (bestId) setActiveId(bestId)
      },
      {
        // On ignore la zone masquée par la navbar en haut de l'écran.
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0, 0.15, 0.3, 0.5, 0.75, 1],
      },
    )

    for (const el of elements) observer.observe(el)

    // Cas limite : bas de page atteint, la dernière section devient active.
    const handleScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 2
      if (atBottom) setActiveId(sectionIds[sectionIds.length - 1])
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [sectionIds])

  return activeId
}
