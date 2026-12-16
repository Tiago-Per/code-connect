import type { AnchorHTMLAttributes } from 'react'

export default function TextLink({
  className = '',
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={`underline underline-offset-2 hover:text-brand focus-visible:outline-2 focus-visible:outline-brand ${className}`}
      {...rest}
    />
  )
}
