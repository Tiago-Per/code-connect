import type { ReactNode } from 'react'
import TextLink from '../atoms/TextLink.tsx'

const layouts = {
  stacked: {
    wrapper: 'flex flex-col items-center gap-2 text-center',
    prompt: 'text-sm',
  },
  inline: {
    wrapper: 'flex flex-col items-start sm:flex-row sm:items-center sm:gap-2',
    prompt: 'text-lg',
  },
}

type AuthSwitchLinkProps = {
  prompt: string
  href: string
  label: string
  icon?: ReactNode
  layout?: keyof typeof layouts
}

/** "Ainda não tem conta? Crie seu cadastro!" — sends the user to the sibling auth page. */
export default function AuthSwitchLink({
  prompt,
  href,
  label,
  icon,
  layout = 'stacked',
}: AuthSwitchLinkProps) {
  return (
    <div className={layouts[layout].wrapper}>
      <p className={layouts[layout].prompt}>{prompt}</p>
      <TextLink
        to={href}
        underline="hover"
        className="flex items-center gap-3 text-lg text-brand"
      >
        {label}
        {icon}
      </TextLink>
    </div>
  )
}
