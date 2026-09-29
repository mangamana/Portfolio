import { useCallback, useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'portfolio-theme'

function readInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'dark'

  const fromDom = document.documentElement.dataset.theme
  if (fromDom === 'light' || fromDom === 'dark') return fromDom

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // localStorage indisponible (mode privé, permissions) : on garde le thème sombre.
  }

  return 'dark'
}

/**
 * Thème sombre par défaut, mémorisé dans `localStorage`.
 * Le script inline de `index.html` applique déjà la valeur avant le rendu,
 * ce hook se contente de la synchroniser avec React.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme

    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute('content', theme === 'dark' ? '#150B13' : '#FDE9E0')

    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Sauvegarde impossible : le thème reste valable pour la session en cours.
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggleTheme, setTheme }
}
