import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import type { Theme } from '@/hooks/useTheme'

interface Star {
  x: number
  y: number
  radius: number
  alpha: number
  phase: number
  speed: number
}

interface Node {
  x: number
  y: number
  vx: number
  vy: number
}

/** Densité volontairement faible : le rendu doit rester discret et peu coûteux. */
const STAR_DENSITY = 1 / 11000
const MAX_STARS = 150
const NODE_COUNT = 14
const LINK_DISTANCE = 170

interface StarFieldProps {
  theme: Theme
}

/**
 * Fond animé : petites étoiles scintillantes et réseau de nœuds reliés,
 * dessinés sur un seul canvas. L'animation se met en pause quand l'onglet
 * est masqué, et devient une image fixe si l'utilisateur réduit les animations.
 */
export function StarField({ theme }: StarFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const isDark = theme === 'dark'
    const starColor = isDark ? '255, 255, 255' : '109, 40, 217'
    const accentColor = isDark ? '196, 181, 253' : '147, 51, 234'
    const nodeColor = isDark ? '168, 85, 247' : '124, 58, 237'

    let width = 0
    let height = 0
    let stars: Star[] = []
    let nodes: Node[] = []
    let frameId = 0
    let running = true

    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const seed = (): void => {
      width = canvas.clientWidth
      height = canvas.clientHeight

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const starCount = Math.min(MAX_STARS, Math.round(width * height * STAR_DENSITY))

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.1 + 0.35,
        alpha: Math.random() * 0.5 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.0009 + 0.0003,
      }))

      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
      }))
    }

    const draw = (time: number): void => {
      ctx.clearRect(0, 0, width, height)

      // Liens du réseau — tracés avant les nœuds pour rester en arrière-plan.
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const distance = Math.hypot(dx, dy)
          if (distance > LINK_DISTANCE) continue

          const strength = (1 - distance / LINK_DISTANCE) * (isDark ? 0.16 : 0.12)
          ctx.strokeStyle = `rgba(${nodeColor}, ${strength})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(nodes[i].x, nodes[i].y)
          ctx.lineTo(nodes[j].x, nodes[j].y)
          ctx.stroke()
        }
      }

      for (const node of nodes) {
        ctx.fillStyle = `rgba(${nodeColor}, ${isDark ? 0.45 : 0.32})`
        ctx.beginPath()
        ctx.arc(node.x, node.y, 1.6, 0, Math.PI * 2)
        ctx.fill()

        if (prefersReducedMotion) continue

        node.x += node.vx
        node.y += node.vy
        if (node.x < 0 || node.x > width) node.vx *= -1
        if (node.y < 0 || node.y > height) node.vy *= -1
      }

      // Étoiles scintillantes.
      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i]
        const twinkle = prefersReducedMotion
          ? star.alpha
          : star.alpha * (0.55 + 0.45 * Math.sin(star.phase + time * star.speed))

        const color = i % 7 === 0 ? accentColor : starColor
        ctx.fillStyle = `rgba(${color}, ${Math.max(twinkle, 0) * (isDark ? 1 : 0.55)})`
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (time: number): void => {
      if (!running) return
      draw(time)
      frameId = requestAnimationFrame(loop)
    }

    seed()

    if (prefersReducedMotion) {
      draw(0)
    } else {
      frameId = requestAnimationFrame(loop)
    }

    // Redimensionnement : on régénère les positions pour couvrir la nouvelle zone.
    let resizeTimer: number | undefined
    const handleResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        seed()
        if (prefersReducedMotion) draw(0)
      }, 180)
    }

    const handleVisibility = () => {
      if (prefersReducedMotion) return
      if (document.hidden) {
        running = false
        cancelAnimationFrame(frameId)
      } else if (!running) {
        running = true
        frameId = requestAnimationFrame(loop)
      }
    }

    window.addEventListener('resize', handleResize)
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      running = false
      cancelAnimationFrame(frameId)
      window.clearTimeout(resizeTimer)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [theme, prefersReducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
