import { useState, type FormEvent } from 'react'
import { LoaderCircle, Send } from 'lucide-react'
import { site } from '@/data/site'
import { Button } from '@/components/UI/Button'
import { cn } from '@/lib/utils'

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>
type Status = 'idle' | 'sending' | 'sent' | 'error'

const EMPTY_FORM: FormValues = { name: '', email: '', subject: '', message: '' }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (values.name.trim().length < 2) errors.name = 'Merci d’indiquer votre nom.'
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Adresse email invalide.'
  if (values.subject.trim().length < 3) errors.subject = 'Merci de préciser un sujet.'
  if (values.message.trim().length < 10) errors.message = 'Votre message est un peu court.'

  return errors
}

const fieldClass =
  'w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/60 ' +
  'transition-[border-color,box-shadow] duration-300 focus:border-[var(--c-line-strong)] focus:outline-none ' +
  'focus:shadow-[0_0_0_3px_var(--glow-soft)]'

/**
 * Le formulaire n'appelle aucun backend fictif :
 *  - si `contactEndpoint` est renseigné (Formspree, EmailJS…), il poste dessus ;
 *  - sinon il ouvre le client mail de l'utilisateur via `mailto:` ;
 *  - si aucun email n'est configuré, il reste désactivé et l'indique clairement.
 */
export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  const isConfigured = Boolean(site.contactEndpoint || site.email)

  const update = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    if (status === 'sent' || status === 'error') setStatus('idle')
  }

  const sendWithMailto = () => {
    const body = `${values.message}\n\n—\n${values.name}\n${values.email}`
    const href = `mailto:${site.email}?subject=${encodeURIComponent(
      values.subject,
    )}&body=${encodeURIComponent(body)}`
    window.location.href = href
    setStatus('sent')
    setValues(EMPTY_FORM)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    if (!site.contactEndpoint) {
      sendWithMailto()
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(site.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })

      if (!response.ok) throw new Error(`Réponse ${response.status}`)

      setStatus('sent')
      setValues(EMPTY_FORM)
    } catch {
      setStatus('error')
    }
  }

  const fields = [
    { id: 'name', label: 'Nom', type: 'text', placeholder: 'Votre nom', autoComplete: 'name' },
    {
      id: 'email',
      label: 'Email',
      type: 'email',
      placeholder: 'vous@exemple.com',
      autoComplete: 'email',
    },
    {
      id: 'subject',
      label: 'Sujet',
      type: 'text',
      placeholder: 'Proposition de stage, question, collaboration…',
      autoComplete: 'off',
    },
  ] as const

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map(({ id, label, type, placeholder, autoComplete }) => (
          <div key={id} className={cn('flex flex-col gap-2', id === 'subject' && 'sm:col-span-2')}>
            <label htmlFor={id} className="text-sm font-medium text-ink">
              {label}
            </label>
            <input
              id={id}
              name={id}
              type={type}
              autoComplete={autoComplete}
              placeholder={placeholder}
              value={values[id]}
              onChange={(event) => update(id, event.target.value)}
              aria-invalid={errors[id] ? 'true' : undefined}
              aria-describedby={errors[id] ? `${id}-erreur` : undefined}
              className={cn(fieldClass, errors[id] && 'border-red-400/70')}
            />
            {errors[id] && (
              <p id={`${id}-erreur`} className="text-xs text-red-400">
                {errors[id]}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="Décrivez votre projet, votre opportunité ou votre question…"
          value={values.message}
          onChange={(event) => update('message', event.target.value)}
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? 'message-erreur' : undefined}
          className={cn(fieldClass, 'resize-y', errors.message && 'border-red-400/70')}
        />
        {errors.message && (
          <p id="message-erreur" className="text-xs text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={!isConfigured || status === 'sending'}>
          {status === 'sending' ? (
            <LoaderCircle size={17} aria-hidden className="animate-spin" />
          ) : (
            <Send size={16} aria-hidden />
          )}
          {status === 'sending' ? 'Envoi…' : 'Envoyer'}
        </Button>

        <p role="status" aria-live="polite" className="text-sm">
          {status === 'sent' && (
            <span className="text-primary-soft">
              Merci ! Votre message est prêt à partir — je vous réponds dès que possible.
            </span>
          )}
          {status === 'error' && (
            <span className="text-red-400">
              L’envoi a échoué. Réessayez, ou écrivez-moi directement par email.
            </span>
          )}
        </p>
      </div>

      {!isConfigured && (
        // Message de configuration : il disparaît dès que `email` ou `contactEndpoint` est renseigné.
        <p className="rounded-xl border border-dashed border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
          ⚙️ Renseigne <code className="font-mono text-primary-soft">email</code> (envoi par
          <code className="font-mono text-primary-soft"> mailto:</code>) ou{' '}
          <code className="font-mono text-primary-soft">contactEndpoint</code> (Formspree, EmailJS…)
          dans <code className="font-mono text-primary-soft">src/data/site.ts</code> pour activer ce
          formulaire.
        </p>
      )}
    </form>
  )
}
