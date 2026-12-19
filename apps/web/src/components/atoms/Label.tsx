import type { LabelHTMLAttributes } from 'react'

const variants = {
  default: 'text-lg text-offwhite',
  muted: 'text-sm text-muted',
}

type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & {
  variant?: keyof typeof variants
}

export default function Label({
  variant = 'default',
  className = '',
  ...rest
}: LabelProps) {
  return <label className={`${variants[variant]} ${className}`} {...rest} />
}
