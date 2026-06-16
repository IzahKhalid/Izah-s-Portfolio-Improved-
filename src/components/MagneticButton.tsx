import type { ReactNode, RefObject } from 'react'
import { useMagnetic } from '../hooks/useMagnetic'

type MagneticButtonProps = {
  children: ReactNode
  className?: string
  href?: string
  onClick?: () => void
  target?: string
  rel?: string
}

export default function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  target,
  rel,
}: MagneticButtonProps) {
  const linkRef = useMagnetic<HTMLAnchorElement>(0.32)
  const buttonRef = useMagnetic<HTMLButtonElement>(0.32)

  if (href) {
    return (
      <a
        ref={linkRef}
        href={href}
        className={`magnetic-btn ${className}`}
        target={target}
        rel={rel}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type="button"
      ref={buttonRef as RefObject<HTMLButtonElement>}
      className={`magnetic-btn ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
