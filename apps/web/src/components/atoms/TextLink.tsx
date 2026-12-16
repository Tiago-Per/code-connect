import type { AnchorHTMLAttributes } from 'react'

const underlines = {
  always: 'underline',
  hover: 'hover:underline',
}

type TextLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  underline?: keyof typeof underlines
}

export default function TextLink({
  underline = 'always',
  className = '',
  ...rest
}: TextLinkProps) {
  return (
    <a
      className={`${underlines[underline]} underline-offset-2 hover:text-brand focus-visible:outline-2 focus-visible:outline-brand ${className}`}
      {...rest}
    />
  )
}
