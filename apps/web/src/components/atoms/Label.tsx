import type { LabelHTMLAttributes } from 'react'

export default function Label({
  className = '',
  ...rest
}: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={`text-lg text-white ${className}`} {...rest} />
}
