import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonSize = 'sm' | 'md'

const base =
  'group relative inline-flex items-center justify-center gap-2 rounded-full font-medium ' +
  'transition-[transform,box-shadow,background-color,border-color,color] duration-300 ' +
  'will-change-transform hover:-translate-y-0.5 active:translate-y-0 ' +
  'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-primary-contrast shadow-[0_10px_34px_-12px_var(--glow-strong)] ' +
    'hover:bg-primary-soft hover:shadow-[0_16px_44px_-12px_var(--glow-strong)]',
  secondary:
    'glass text-ink hover:border-[var(--c-line-strong)] hover:bg-surface-strong ' +
    'hover:shadow-[0_14px_38px_-18px_var(--glow-strong)]',
  ghost: 'text-muted hover:text-ink',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm sm:text-base',
}

interface CommonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}

interface LinkButtonProps extends CommonProps {
  href: string
  external?: boolean
  ariaLabel?: string
  onClick?: () => void
}

export function LinkButton({
  href,
  external = false,
  variant = 'primary',
  size = 'md',
  className,
  ariaLabel,
  onClick,
  children,
}: LinkButtonProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {children}
    </a>
  )
}
