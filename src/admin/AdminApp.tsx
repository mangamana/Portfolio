import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ExternalLink, Plus, Save, Trash2 } from 'lucide-react'
import {
  projectAccents,
  projectIcons,
  type ProjectData,
  type ProjectIconName,
} from '@/data/projects'
import { cn } from '@/lib/utils'

const API = '/__admin'

type Notice = { kind: 'ok' | 'error'; text: string } | null

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
}

function emptyProject(): ProjectData {
  return {
    id: '',
    name: '',
    summary: '',
    context: null,
    problem: null,
    solution: null,
    features: [],
    tech: [],
    role: null,
    status: null,
    github: null,
    demo: null,
    icon: 'Code',
    accent: 'violet',
    image: null,
    gallery: [],
  }
}

/** Champ texte optionnel : une chaîne vide devient `null` (rien d'inventé côté site). */
const orNull = (value: string): string | null => (value.trim() ? value : null)

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '')
    reader.onerror = () => reject(new Error('Lecture du fichier impossible'))
    reader.readAsDataURL(file)
  })
}

const inputClass =
  'w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-primary focus:outline-none'

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-ink">{label}</span>
      {children}
      {hint && <span className="block text-xs text-muted">{hint}</span>}
    </label>
  )
}

export function AdminApp() {
  const [list, setList] = useState<ProjectData[]>([])
  const [selected, setSelected] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState<Notice>(null)

  useEffect(() => {
    fetch(`${API}/projects`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Lecture impossible'))))
      .then((data: ProjectData[]) => {
        setList(data)
        setLoaded(true)
      })
      .catch(() =>
        setNotice({
          kind: 'error',
          text: 'Impossible de charger les projets. Lancez le site avec « npm run dev ».',
        }),
      )
  }, [])

  useEffect(() => {
    if (!dirty) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const project = list[selected] as ProjectData | undefined

  const update = useCallback(
    (patch: Partial<ProjectData>) => {
      setList((current) => current.map((p, i) => (i === selected ? { ...p, ...patch } : p)))
      setDirty(true)
    },
    [selected],
  )

  const duplicateId = useMemo(
    () => !!project && list.some((p, i) => i !== selected && p.id === project.id),
    [list, project, selected],
  )

  function addProject() {
    setList((current) => [...current, emptyProject()])
    setSelected(list.length)
    setDirty(true)
  }

  function removeProject() {
    if (!project || !window.confirm(`Supprimer « ${project.name || 'ce projet'} » ?`)) return
    setList((current) => current.filter((_, i) => i !== selected))
    setSelected(Math.max(0, selected - 1))
    setDirty(true)
  }

  function move(direction: -1 | 1) {
    const target = selected + direction
    if (target < 0 || target >= list.length) return
    setList((current) => {
      const next = [...current]
      ;[next[selected], next[target]] = [next[target], next[selected]]
      return next
    })
    setSelected(target)
    setDirty(true)
  }

  /** Envoie une image au serveur de dev et renvoie son chemin public. */
  async function sendImage(file: File): Promise<string | null> {
    if (!project) return null
    if (!project.id) {
      setNotice({ kind: 'error', text: 'Renseignez d’abord le nom du projet.' })
      return null
    }
    try {
      const res = await fetch(`${API}/upload`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: project.id, type: file.type, data: await fileToBase64(file) }),
      })
      const body = await res.json()
      if (!res.ok) throw new Error(body.error)
      return body.path as string
    } catch (error) {
      setNotice({ kind: 'error', text: error instanceof Error ? error.message : 'Échec de l’envoi' })
      return null
    }
  }

  async function uploadCover(file: File) {
    const path = await sendImage(file)
    if (path) update({ image: path })
  }

  async function uploadGallery(files: File[]) {
    const paths: string[] = []
    for (const file of files) {
      const path = await sendImage(file)
      if (path) paths.push(path)
    }
    if (paths.length) update({ gallery: [...(project?.gallery ?? []), ...paths] })
  }

  async function save() {
    const invalid = list.findIndex((p) => !p.name.trim() || !p.id || !p.summary.trim())
    if (invalid !== -1) {
      setSelected(invalid)
      setNotice({ kind: 'error', text: 'Chaque projet doit avoir un nom et un résumé.' })
      return
    }
    if (new Set(list.map((p) => p.id)).size !== list.length) {
      setNotice({ kind: 'error', text: 'Deux projets ont le même identifiant.' })
      return
    }
    setSaving(true)
    try {
      const res = await fetch(`${API}/projects`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(list),
      })
      const body = await res.json()
      if (!res.ok) throw new Error(body.error)
      setDirty(false)
      setNotice({
        kind: 'ok',
        text: 'Enregistré. Pour publier : git add . puis git commit puis git push.',
      })
    } catch (error) {
      setNotice({
        kind: 'error',
        text: error instanceof Error ? error.message : 'Échec de l’enregistrement',
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="sticky top-0 z-10 border-b border-line bg-canvas/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
          <h1 className="font-display text-lg font-semibold">Administration des projets</h1>
          <a
            href="/#projets"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink"
          >
            Voir le site <ExternalLink size={14} />
          </a>
          <div className="ml-auto flex items-center gap-3">
            {dirty && <span className="text-xs text-muted">Modifications non enregistrées</span>}
            <button
              type="button"
              onClick={save}
              disabled={!dirty || saving}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-contrast disabled:opacity-40"
            >
              <Save size={16} /> {saving ? 'Enregistrement…' : 'Enregistrer'}
            </button>
          </div>
        </div>
        {notice && (
          <p
            role="status"
            className={cn(
              'mx-auto max-w-6xl px-4 pb-3 text-sm',
              notice.kind === 'ok' ? 'text-primary-soft' : 'text-red-400',
            )}
          >
            {notice.text}
          </p>
        )}
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[18rem_1fr]">
        <aside className="space-y-2">
          <button
            type="button"
            onClick={addProject}
            disabled={!loaded}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-line-strong px-4 py-3 text-sm font-medium hover:bg-surface disabled:opacity-40"
          >
            <Plus size={16} /> Nouveau projet
          </button>
          <ul className="space-y-1.5">
            {list.map((p, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setSelected(i)}
                  className={cn(
                    'w-full rounded-xl border px-3.5 py-2.5 text-left text-sm',
                    i === selected
                      ? 'border-primary bg-surface-strong'
                      : 'border-line bg-surface hover:bg-surface-strong',
                  )}
                >
                  <span className="block truncate font-medium">{p.name || 'Sans titre'}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {project ? (
          <section
            key={`${selected}-${list.length}`}
            className="space-y-5 rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-6"
          >
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => move(-1)}
                disabled={selected === 0}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs disabled:opacity-40"
              >
                <ArrowUp size={14} /> Monter
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                disabled={selected === list.length - 1}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs disabled:opacity-40"
              >
                <ArrowDown size={14} /> Descendre
              </button>
              <button
                type="button"
                onClick={removeProject}
                className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-red-400/50 px-3 py-1.5 text-xs text-red-400"
              >
                <Trash2 size={14} /> Supprimer
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nom du projet *">
                <input
                  className={inputClass}
                  value={project.name}
                  onChange={(e) => {
                    // L'identifiant suit le nom tant qu'il n'a pas été personnalisé.
                    const follows = !project.id || project.id === slugify(project.name)
                    update({
                      name: e.target.value,
                      ...(follows ? { id: slugify(e.target.value) } : {}),
                    })
                  }}
                />
              </Field>
              <Field
                label="Identifiant"
                hint={
                  duplicateId
                    ? 'Cet identifiant est déjà utilisé.'
                    : 'Généré depuis le nom (lettres, chiffres, tirets).'
                }
              >
                <input
                  className={inputClass}
                  value={project.id}
                  onChange={(e) => update({ id: slugify(e.target.value) })}
                />
              </Field>
            </div>

            <Field label="Résumé (affiché sur la carte) *">
              <textarea
                rows={3}
                className={inputClass}
                value={project.summary}
                onChange={(e) => update({ summary: e.target.value })}
              />
            </Field>

            <Field label="Contexte">
              <textarea
                rows={2}
                className={inputClass}
                value={project.context ?? ''}
                onChange={(e) => update({ context: orNull(e.target.value) })}
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Problème adressé">
                <textarea
                  rows={3}
                  className={inputClass}
                  value={project.problem ?? ''}
                  onChange={(e) => update({ problem: orNull(e.target.value) })}
                />
              </Field>
              <Field label="Solution apportée">
                <textarea
                  rows={3}
                  className={inputClass}
                  value={project.solution ?? ''}
                  onChange={(e) => update({ solution: orNull(e.target.value) })}
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Fonctionnalités" hint="Une par ligne.">
                <textarea
                  rows={5}
                  className={inputClass}
                  defaultValue={project.features.join('\n')}
                  onChange={(e) =>
                    update({
                      features: e.target.value
                        .split('\n')
                        .map((f) => f.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </Field>
              <Field
                label="Technologies"
                hint="Séparées par des virgules. Les filtres du site utilisent : Python, IA / Data, Excel."
              >
                <textarea
                  rows={5}
                  className={inputClass}
                  defaultValue={project.tech.join(', ')}
                  onChange={(e) =>
                    update({
                      tech: e.target.value
                        .split(',')
                        .map((t) => t.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Votre rôle" hint="Laissez vide si non précisé.">
                <input
                  className={inputClass}
                  value={project.role ?? ''}
                  onChange={(e) => update({ role: orNull(e.target.value) })}
                />
              </Field>
              <Field label="État d’avancement" hint="Laissez vide si non précisé.">
                <input
                  className={inputClass}
                  value={project.status ?? ''}
                  onChange={(e) => update({ status: orNull(e.target.value) })}
                />
              </Field>
              <Field label="Lien GitHub">
                <input
                  type="url"
                  placeholder="https://github.com/…"
                  className={inputClass}
                  value={project.github ?? ''}
                  onChange={(e) => update({ github: orNull(e.target.value.trim()) })}
                />
              </Field>
              <Field label="Lien de démo">
                <input
                  type="url"
                  placeholder="https://…"
                  className={inputClass}
                  value={project.demo ?? ''}
                  onChange={(e) => update({ demo: orNull(e.target.value.trim()) })}
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Icône">
                <select
                  className={inputClass}
                  value={project.icon}
                  onChange={(e) => update({ icon: e.target.value as ProjectIconName })}
                >
                  {Object.keys(projectIcons).map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Couleur">
                <select
                  className={inputClass}
                  value={project.accent}
                  onChange={(e) => update({ accent: e.target.value as ProjectData['accent'] })}
                >
                  {projectAccents.map((accent) => (
                    <option key={accent} value={accent}>
                      {accent}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field
              label="Image principale"
              hint="PNG, JPG, WebP ou GIF. Affichée sur la carte à la place de l’illustration."
            >
              <div className="flex flex-wrap items-center gap-4">
                {project.image && (
                  <img
                    src={project.image}
                    alt=""
                    className="h-24 w-40 rounded-lg border border-line object-cover"
                  />
                )}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  className="text-sm"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) void uploadCover(file)
                    e.target.value = ''
                  }}
                />
                {project.image && (
                  <button
                    type="button"
                    onClick={() => update({ image: null })}
                    className="text-xs text-red-400 underline"
                  >
                    Retirer l’image
                  </button>
                )}
              </div>
            </Field>

            <Field
              label="Galerie de captures"
              hint="Affichées dans la fenêtre de détail du projet. Plusieurs fichiers possibles."
            >
              <div className="space-y-3">
                {project.gallery.length > 0 && (
                  <ul className="flex flex-wrap gap-3">
                    {project.gallery.map((src, index) => (
                      <li key={src} className="space-y-1">
                        <img
                          src={src}
                          alt=""
                          className="h-20 w-32 rounded-lg border border-line object-cover object-top"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            update({ gallery: project.gallery.filter((_, i) => i !== index) })
                          }
                          className="text-xs text-red-400 underline"
                        >
                          Retirer
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <input
                  type="file"
                  multiple
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  className="text-sm"
                  onChange={(e) => {
                    const files = Array.from(e.target.files ?? [])
                    if (files.length) void uploadGallery(files)
                    e.target.value = ''
                  }}
                />
              </div>
            </Field>
          </section>
        ) : (
          <p className="text-sm text-muted">
            {loaded ? 'Aucun projet. Cliquez sur « Nouveau projet ».' : 'Chargement…'}
          </p>
        )}
      </div>
    </div>
  )
}
