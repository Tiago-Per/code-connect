import { Link } from 'react-router'
import type { LinkProps } from 'react-router'

const underlines = {
  always: 'underline',
  hover: 'hover:underline',
}

type TextLinkProps = LinkProps & {
  underline?: keyof typeof underlines
}

export default function TextLink({
  underline = 'always',
  className = '',
  ...rest
}: TextLinkProps) {
  return (
    <Link
      className={`${underlines[underline]} underline-offset-2 hover:text-brand focus-visible:outline-2 focus-visible:outline-brand ${className}`}
      {...rest}
    />
  )
}
