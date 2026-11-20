import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleCheck, ExternalLink, X } from 'lucide-react'
import type { Project } from '@/data/projects'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { GithubIcon } from '@/components/UI/BrandIcons'
import { ProjectVisual } from './ProjectVisual'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

/** Champ non renseigné : on l'indique explicitement plutôt que d'inventer. */
function Field({ label, value }: { label: string; value: string | null }) {
  return (
    <div>
      <dt className="font-mono text-[0.7rem] tracking-[0.18em] text-primary-soft uppercase">
        {label}
      </dt>
      <dd className={value ? 'mt-2 text-sm leading-relaxed text-muted' : 'mt-2 text-sm text-muted/60 italic'}>
        {value ?? 'À compléter'}
      </dd>
    </div>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h4 className="font-mono text-[0.7rem] tracking-[0.18em] text-primary-soft uppercase">
        {title}
      </h4>
      <div className="mt-3">{children}</div>
    </section>
  )
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useLockBodyScroll(project !== null)

  useEffect(() => {
    if (!project) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      // Piège à focus : le clavier reste dans la modale tant qu'elle est ouverte.
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus()
    }
  }, [project, onClose])

  return createPortal(
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center overflow-y-auto p-0 sm:items-center sm:p-6"
          role="presentation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modale-projet-titre"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong relative my-auto w-full max-w-3xl overflow-hidden rounded-t-3xl sm:rounded-[var(--radius-card)]"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Fermer le détail du projet"
              className="absolute top-4 right-4 z-10 grid size-10 place-items-center rounded-full border border-line bg-[color-mix(in_srgb,var(--c-elevated)_88%,transparent)] text-ink transition-[border-color,transform] duration-300 hover:scale-105 hover:border-[var(--c-line-strong)]"
            >
              <X size={18} aria-hidden />
            </button>

            <ProjectVisual
              icon={project.icon}
              accent={project.accent}
              image={project.image}
              size="modal"
            />

            <div className="max-h-[68svh] overflow-y-auto p-6 sm:max-h-[64svh] sm:p-8">
              <h3 id="modale-projet-titre" className="text-2xl sm:text-3xl">
                {project.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {project.summary}
              </p>

              <div className="mt-8 flex flex-col gap-7">
                {project.gallery.length > 0 && (
                  <Block title="Captures d’écran">
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {[project.image, ...project.gallery]
                        .filter((src): src is string => !!src)
                        .map((src) => (
                          <li key={src}>
                            <a
                              href={src}
                              target="_blank"
                              rel="noreferrer"
                              className="block overflow-hidden rounded-xl border border-line transition-colors hover:border-[var(--c-line-strong)]"
                            >
                              <img
                                src={src}
                                alt={`Capture d’écran de ${project.name}`}
                                loading="lazy"
                                className="aspect-[16/10] w-full object-cover object-top"
                              />
                            </a>
                          </li>
                        ))}
                    </ul>
                  </Block>
                )}

                {project.context && (
                  <Block title="Contexte">
                    <p className="text-sm leading-relaxed text-muted">{project.context}</p>
                  </Block>
                )}

                {project.problem && (
                  <Block title="Problème">
                    <p className="text-sm leading-relaxed text-muted">{project.problem}</p>
                  </Block>
                )}

                {project.solution && (
                  <Block title="Solution">
                    <p className="text-sm leading-relaxed text-muted">{project.solution}</p>
                  </Block>
                )}

                {project.features.length > 0 && (
                  <Block title="Fonctionnalités">
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-muted">
                          <CircleCheck
                            size={15}
                            aria-hidden
                            className="mt-0.5 shrink-0 text-primary-soft"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </Block>
                )}

                <Block title="Technologies">
                  <ul className="flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[0.72rem] text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Block>

                {(project.role || project.status) && (
                  <dl className="grid gap-6 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-2">
                    {project.role && <Field label="Rôle" value={project.role} />}
                    {project.status && <Field label="État du projet" value={project.status} />}
                  </dl>
                )}

                {(project.github || project.demo) && (
                  <div className="flex flex-wrap gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-300 hover:border-[var(--c-line-strong)]"
                      >
                        <GithubIcon size={16} />
                        Code source
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-contrast transition-colors duration-300 hover:bg-primary-soft"
                      >
                        <ExternalLink size={16} aria-hidden />
                        Voir la démo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
